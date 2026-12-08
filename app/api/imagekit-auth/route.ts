import crypto from "node:crypto";
import { serverClient } from "@/lib/supabase/server";
import { supabaseConfigured } from "@/lib/supabase/env";

/**
 * Signs a one-time ImageKit upload for a signed-in admin. The browser then
 * uploads the photo straight to ImageKit; the private key never leaves the server.
 */
export async function GET() {
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  const publicKey = process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY;
  const urlEndpoint = process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT;
  if (!privateKey || !publicKey || !urlEndpoint) {
    return Response.json({ error: "ImageKit keys are not set." }, { status: 500 });
  }
  if (!supabaseConfigured) return Response.json({ error: "Supabase is not set up." }, { status: 500 });

  const db = await serverClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  const { data: isAdmin } = user ? await db.rpc("is_admin") : { data: false };
  if (!user || !isAdmin) return Response.json({ error: "Not authorised." }, { status: 401 });

  const token = crypto.randomUUID();
  const expire = Math.floor(Date.now() / 1000) + 10 * 60; // valid for 10 minutes
  const signature = crypto.createHmac("sha1", privateKey).update(token + expire).digest("hex");
  return Response.json({ token, expire, signature, publicKey, urlEndpoint }, { headers: { "cache-control": "no-store" } });
}
