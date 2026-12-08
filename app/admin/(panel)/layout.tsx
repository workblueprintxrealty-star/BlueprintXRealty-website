import { Suspense } from "react";
import SignOut from "@/components/admin/SignOut";
import Sidebar from "@/components/admin/Sidebar";
import { requireAdmin } from "@/lib/supabase/server";

/** Signed-in admin's email + sign out. Reads the session, so it streams in. */
async function Account() {
  const { admin } = await requireAdmin();
  return (
    <div className="adm-account">
      <span className="adm-account__avatar">{admin.email.slice(0, 1).toUpperCase()}</span>
      <span className="adm-account__email" title={admin.email}>
        {admin.email}
      </span>
      <SignOut />
    </div>
  );
}

export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="adm-shell">
      <Sidebar
        account={
          <Suspense fallback={<div className="adm-account adm-account--loading" />}>
            <Account />
          </Suspense>
        }
      />
      <main className="adm-main">{children}</main>
    </div>
  );
}
