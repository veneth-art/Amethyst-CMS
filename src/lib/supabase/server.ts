import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Supabase client for Server Components and Server Actions.
 * Reads the auth session from Next.js cookies.
 *
 * `cookies()` returns a promise in Next.js 15, so we await it inside the
 * cookie getters. `setAll` is best-effort: Server Components cannot write
 * response cookies, so writes are silently ignored there (middleware handles
 * token refreshes instead).
 */
export function createClient() {
  const cookieStore = cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: async () => {
          const store = await cookieStore;
          return store.getAll();
        },
        setAll: async (cookiesToSet, _headers) => {
          try {
            const store = await cookieStore;
            cookiesToSet.forEach(({ name, value, options }) =>
              store.set(name, value, options)
            );
          } catch {
            // `setAll` called from a Server Component where response
            // cookies cannot be set. This is expected; middleware refreshes
            // the session on the next navigation.
          }
        },
      },
    }
  );
}
