import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { SUPABASE_URL } from "./env";

/**
 * Service-role client: bypasses row-level security. Server only, and used ONLY for the
 * admin login codes (public.admin_otps / admin_mfa_sessions), which no browser may touch.
 * Key: SUPABASE_SECRET_KEY (Supabase → Project Settings → API keys → secret key).
 */
export const serviceKey = () => process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "";

let client: SupabaseClient | null = null;
export function serviceClient(): SupabaseClient | null {
  const key = serviceKey();
  if (!SUPABASE_URL || !key) return null;
  client ??= createClient(SUPABASE_URL, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return client;
}
