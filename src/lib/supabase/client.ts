import { createBrowserClient } from "@supabase/ssr";

/**
 * Supabase client for browser (Client Components).
 * Use this only inside 'use client' components or event handlers.
 * Falls back to document.cookie for session persistence.
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  );
}
