"use server";

import crypto from "node:crypto";
import { emailShell, esc, sendEmail } from "@/lib/email";
import { site } from "@/lib/site";
import { serverClient } from "@/lib/supabase/server";
import { serviceClient, serviceKey } from "@/lib/supabase/service";

/**
 * Second step of the admin login: a 6-digit code emailed to the admin's own address.
 * Codes last 10 minutes, allow 5 tries, and at most 3 can be requested per 15 minutes.
 * A correct code marks this login session as verified for 12 hours (public.admin_mfa_sessions),
 * which public.is_admin() requires before any lead or property can be read or changed.
 */

const CODE_TTL_MIN = 10;
const MAX_TRIES = 5;
const MAX_CODES_PER_15_MIN = 3;
const SESSION_HOURS = 12;

type Who = { userId: string; email: string; sessionId: string };

/** Signed in with the password, on the admin list, and which login session this is. */
async function who(): Promise<Who | { error: string }> {
  const db = await serverClient();
  const { data, error } = await db.auth.getClaims();
  const claims = data?.claims as { sub?: string; email?: string; session_id?: string } | undefined;
  if (error || !claims?.sub || !claims.session_id) return { error: "Your sign-in has expired. Please sign in again." };
  const { data: member } = await db.rpc("is_admin_member");
  if (!member) return { error: "This account is not on the admin list." };
  return { userId: claims.sub, email: claims.email ?? "", sessionId: claims.session_id };
}

const hash = (sessionId: string, code: string) =>
  crypto.createHmac("sha256", serviceKey()).update(`${sessionId}:${code}`).digest("hex");

export async function sendAdminCode(): Promise<{ ok: boolean; error?: string; sentTo?: string }> {
  const svc = serviceClient();
  if (!svc) return { ok: false, error: "Two-step login is not set up: SUPABASE_SECRET_KEY is missing on the server." };
  const me = await who();
  if ("error" in me) return { ok: false, error: me.error };
  if (!me.email) return { ok: false, error: "This account has no email address." };

  const since = new Date(Date.now() - 15 * 60_000).toISOString();
  const { count } = await svc
    .from("admin_otps")
    .select("id", { count: "exact", head: true })
    .eq("user_id", me.userId)
    .gte("created_at", since);
  if ((count ?? 0) >= MAX_CODES_PER_15_MIN) {
    return { ok: false, error: "Too many codes requested. Please wait 15 minutes and try again." };
  }

  const code = String(crypto.randomInt(0, 1_000_000)).padStart(6, "0");
  const { error } = await svc.from("admin_otps").insert({
    user_id: me.userId,
    session_id: me.sessionId,
    code_hash: hash(me.sessionId, code),
    expires_at: new Date(Date.now() + CODE_TTL_MIN * 60_000).toISOString(),
  });
  if (error) {
    console.error("[admin-2fa] could not store code:", error.message);
    return { ok: false, error: "Could not create a code. Has supabase/migrations/003 been run?" };
  }

  const when = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
  const sent = await sendEmail({
    to: [me.email],
    subject: `${code} is your ${site.name} admin code`,
    html: emailShell(
      "Admin sign-in",
      "Your sign-in code",
      `<div style="padding:24px;color:#0a1930;font-size:15px;line-height:1.6">
        <p style="margin:0 0 16px">Use this code to finish signing in to the admin panel:</p>
        <div style="font-size:34px;letter-spacing:.35em;font-weight:bold;padding:14px 0">${esc(code)}</div>
        <p style="margin:16px 0 0;color:#6b6457;font-size:13px">It expires in ${CODE_TTL_MIN} minutes. Requested ${esc(when)} IST.
        If you did not just sign in, someone may know your password: change it in Supabase straight away.</p>
      </div>`,
    ),
    text: `Your ${site.name} admin sign-in code is ${code}. It expires in ${CODE_TTL_MIN} minutes. If you did not just sign in, change your password straight away.`,
  });
  if (!sent) return { ok: false, error: "The code could not be emailed. Please try again." };

  const [user, domain] = me.email.split("@");
  return { ok: true, sentTo: `${user.slice(0, 2)}${"•".repeat(Math.max(1, user.length - 2))}@${domain}` };
}

export async function verifyAdminCode(input: string): Promise<{ ok: boolean; error?: string }> {
  const svc = serviceClient();
  if (!svc) return { ok: false, error: "Two-step login is not set up on the server." };
  const me = await who();
  if ("error" in me) return { ok: false, error: me.error };
  const code = String(input ?? "").replace(/\D/g, "");
  if (code.length !== 6) return { ok: false, error: "Enter the 6-digit code from the email." };

  const { data: row } = await svc
    .from("admin_otps")
    .select("id, code_hash, attempts, expires_at")
    .eq("session_id", me.sessionId)
    .eq("user_id", me.userId)
    .is("used_at", null)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (!row || new Date(row.expires_at) < new Date()) return { ok: false, error: "This code has expired. Send a new one." };
  if (row.attempts >= MAX_TRIES) return { ok: false, error: "Too many wrong attempts. Send a new code." };

  const expected = Buffer.from(row.code_hash, "hex");
  const given = Buffer.from(hash(me.sessionId, code), "hex");
  if (expected.length !== given.length || !crypto.timingSafeEqual(expected, given)) {
    await svc.from("admin_otps").update({ attempts: row.attempts + 1 }).eq("id", row.id);
    const left = MAX_TRIES - row.attempts - 1;
    return { ok: false, error: left > 0 ? `Wrong code. ${left} ${left === 1 ? "try" : "tries"} left.` : "Too many wrong attempts. Send a new code." };
  }

  await svc.from("admin_otps").update({ used_at: new Date().toISOString() }).eq("id", row.id);
  const { error } = await svc.from("admin_mfa_sessions").upsert({
    session_id: me.sessionId,
    user_id: me.userId,
    verified_at: new Date().toISOString(),
    expires_at: new Date(Date.now() + SESSION_HOURS * 3_600_000).toISOString(),
  });
  if (error) {
    console.error("[admin-2fa] could not mark session verified:", error.message);
    return { ok: false, error: "Could not complete sign-in. Please try again." };
  }
  return { ok: true };
}
