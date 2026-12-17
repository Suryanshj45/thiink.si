import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Browser client: publishable key only, RLS-enforced (same pattern as site/).
// Returns null when unconfigured so the scaffold runs without a backend.
let client: SupabaseClient | null | undefined;

export function getSupabase(): SupabaseClient | null {
  if (client !== undefined) return client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  client = url && key ? createClient(url, key) : null;
  return client;
}
