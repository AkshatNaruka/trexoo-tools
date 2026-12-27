import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type CommerceSupabase = SupabaseClient;

let cached: CommerceSupabase | null = null;

export function isSupabaseConfigured(): boolean {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

/** Server-only client (service role). Returns null when env is not configured. */
export function getSupabaseAdmin(): CommerceSupabase | null {
  if (!isSupabaseConfigured()) return null;
  if (cached) return cached;

  const url = process.env.SUPABASE_URL!;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  cached = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return cached;
}