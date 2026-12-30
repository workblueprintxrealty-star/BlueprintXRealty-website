"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { sendAdminCode, verifyAdminCode } from "@/app/admin/verify/actions";
import { browserClient } from "@/lib/supabase/browser";

/** Second login step: sends a code to the admin's email on arrival, then checks it. */
export default function VerifyForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [status, setStatus] = useState("Sending a 6-digit code to your email…");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const sentOnce = useRef(false);

  async function send() {
    setError("");
    setStatus("Sending a 6-digit code to your email…");
    const res = await sendAdminCode();
    if (res.ok) setStatus(`We sent a 6-digit code to ${res.sentTo}. It expires in 10 minutes.`);
    else {
      setStatus("");
      setError(res.error ?? "Could not send a code.");
    }
  }

  useEffect(() => {
    if (sentOnce.current) return;
    sentOnce.current = true;
    send();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await verifyAdminCode(String(new FormData(e.currentTarget).get("code") ?? ""));
    if (!res.ok) {
      setError(res.error ?? "Wrong code.");
      setBusy(false);
      return;
    }
    const next = params.get("next");
    router.replace(next && next.startsWith("/admin") && !next.startsWith("/admin/login") && !next.startsWith("/admin/verify") ? next : "/admin/dashboard");
    router.refresh();
  }

  return (
    <form className="adm-form" onSubmit={onSubmit}>
      {status && <p className="adm-muted">{status}</p>}
      <label className="adm-field">
        <span>Code</span>
        <input name="code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9 ]{6,7}" maxLength={7} required autoFocus />
      </label>
      {error && <p className="adm-error">{error}</p>}
      <button className="adm-btn adm-btn--primary adm-btn--block" disabled={busy}>
        {busy ? "Checking…" : "Verify and continue"}
      </button>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
        <button type="button" className="adm-btn" onClick={send}>
          Send a new code
        </button>
        <button
          type="button"
          className="adm-btn"
          onClick={async () => {
            await browserClient().auth.signOut();
            router.replace("/admin/login");
          }}
        >
          Use another account
        </button>
      </div>
    </form>
  );
}
