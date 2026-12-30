import type { Metadata } from "next";
import { Suspense } from "react";
import VerifyForm from "@/components/admin/VerifyForm";

export const metadata: Metadata = { title: "Enter code" };

export default function VerifyPage() {
  return (
    <div className="adm-login">
      <div className="adm-login__card">
        {/* eslint-disable-next-line @next/next/no-img-element -- small static logo */}
        <img src="/brand/logo-gold.png" alt="Blueprint X Realty" className="adm-login__logo" />
        <p className="adm-eyebrow">Admin panel</p>
        <h1 className="adm-h1">Check your email</h1>
        <Suspense fallback={<div className="adm-skeleton" style={{ height: 180 }} />}>
          <VerifyForm />
        </Suspense>
      </div>
    </div>
  );
}
