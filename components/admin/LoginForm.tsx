"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { browserClient } from "@/lib/supabase/browser";

export default function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const denied = params.has("denied");
  const [error, setError] = useState(denied ? "This account is not on the admin list." : "");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    const supabase = browserClient();
    if (denied) await supabase.auth.signOut();
    const { error } = await supabase.auth.signInWithPassword({
      email: String(f.get("email") ?? "").trim(),
      password: String(f.get("password") ?? ""),
    });
    if (error) {
      setError(error.message === "Invalid login credentials" ? "Wrong email or password." : error.message);
      setBusy(false);
      return;
    }
    // password correct: make sure this account is on the admin list, then ask for the emailed code
    const { data: isAdmin, error: rpcError } = await supabase.rpc("is_admin_member");
    if (rpcError || !isAdmin) {
      await supabase.auth.signOut();
      setError(
        rpcError
          ? `Could not check admin access: ${rpcError.message}`
          : "Signed in, but this account is not on the admin list. Add it to public.admins in Supabase."
      );
      setBusy(false);
      return;
    }
    const next = params.get("next");
    const target = next && next.startsWith("/admin") && !next.startsWith("/admin/login") ? next : "/admin/dashboard";
    router.replace(`/admin/verify?next=${encodeURIComponent(target)}`);
    router.refresh();
  }

  return (
    <form className="adm-form" onSubmit={onSubmit}>
      <label className="adm-field">
        <span>Email</span>
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label className="adm-field">
        <span>Password</span>
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      {error && <p className="adm-error">{error}</p>}
      <button className="adm-btn adm-btn--primary adm-btn--block" disabled={busy}>
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
