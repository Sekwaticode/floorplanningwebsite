import "server-only";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { supabaseKey, supabaseUrl } from "./env";

/**
 * Client acting as the signed-in admin (reads the auth cookies).
 * Create one per request; never share it.
 */
export async function createSessionClient() {
  const cookieStore = await cookies();

  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Called while rendering, where cookies are read-only. The proxy
          // refreshes the session on every /admin request, so this is safe.
        }
      },
    },
  });
}

/**
 * Anonymous client with no session, for reading public content inside
 * `"use cache"` functions (which cannot read cookies).
 */
export function createPublicClient() {
  return createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
