import type { Metadata } from "next";
import { Suspense } from "react";
import LoginForm from "@/components/admin/LoginForm";
import { supabaseConfigured } from "@/lib/supabase/env";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="adm-login">
      <div className="adm-login__card">
        {/* eslint-disable-next-line @next/next/no-img-element -- small static logo */}
        <img src="/brand/logo-gold.png" alt="Blueprint X Realty" className="adm-login__logo" />
        <p className="adm-eyebrow">Admin panel</p>
        <h1 className="adm-h1">Sign in</h1>
        {supabaseConfigured ? (
          <Suspense fallback={<div className="adm-skeleton" style={{ height: 220 }} />}>
            <LoginForm />
          </Suspense>
        ) : (
          <div className="adm-note">
            <strong>Supabase is not connected yet.</strong>
            <p>
              Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to{" "}
              <code>.env.local</code> (and to Vercel), run <code>supabase/schema.sql</code>, then restart the server.
              See the README for the full steps.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
