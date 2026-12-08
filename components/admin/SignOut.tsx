"use client";

import { useRouter } from "next/navigation";
import { browserClient } from "@/lib/supabase/browser";

export default function SignOut() {
  const router = useRouter();
  return (
    <button
      type="button"
      className="adm-signout"
      onClick={async () => {
        await browserClient().auth.signOut();
        router.replace("/admin/login");
        router.refresh();
      }}
    >
      Sign out
    </button>
  );
}
