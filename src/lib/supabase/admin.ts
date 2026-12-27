import { createClient } from "@supabase/supabase-js";

/**
 * Supabase admin client using the service role key.
 * Server-only — bypasses RLS. Never expose to the browser.
 * Use only after verifying the caller is authenticated staff.
 */
export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}
