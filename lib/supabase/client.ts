import { createBrowserClient } from "@supabase/ssr";
import { supabaseKey, supabaseUrl } from "./env";

/** Browser client for the admin (used for direct image uploads). */
export function createBrowserSupabase() {
  return createBrowserClient(supabaseUrl, supabaseKey);
}
