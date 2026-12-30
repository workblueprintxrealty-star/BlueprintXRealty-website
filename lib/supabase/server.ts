import "server-only";
import { createServerClient } from "@supabase/ssr";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SUPABASE_ANON_KEY, SUPABASE_URL, supabaseConfigured } from "./env";

/**
 * Supabase client bound to the signed-in admin's cookies. Every query runs as
 * that user, so row-level security decides what they can see and change.
 * Reads the request: only call it behind a <Suspense> boundary or in a Server Action.
 */
export async function serverClient() {
  // Supabase reads the clock (token expiry); mark everything after this as
  // request-time work so prerendering never captures it.
  await io();
  const store = await cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // called from a Server Component: the proxy refreshes cookies instead
        }
      },
    },
  });
}

export type Admin = { id: string; email: string };

/**
 * Data-access gate for every admin page and action: signed in, listed in public.admins,
 * AND this login session passed the emailed code (see app/admin/verify). Redirects otherwise.
 */
export async function requireAdmin(): Promise<{ admin: Admin; db: Awaited<ReturnType<typeof serverClient>> }> {
  if (!supabaseConfigured) redirect("/admin/login?setup=1");
  const db = await serverClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: isAdmin } = await db.rpc("is_admin");
  if (!isAdmin) {
    // on the list but this login hasn't passed the emailed code yet: second step
    const { data: member } = await db.rpc("is_admin_member");
    redirect(member ? "/admin/verify" : "/admin/login?denied=1");
  }
  return { admin: { id: user.id, email: user.email ?? "" }, db };
}
