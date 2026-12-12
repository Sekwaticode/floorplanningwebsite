import "server-only";
import { connection } from "next/server";
import { createSessionClient } from "@/lib/supabase/server";

export type AdminSession = {
  supabase: Awaited<ReturnType<typeof createSessionClient>>;
  userId: string;
  email: string;
  isAdmin: boolean;
};

/**
 * The signed-in user, or null when signed out. `isAdmin` is true only for
 * users listed in the `admins` table; the database enforces the same rule
 * with row level security, so this check is for showing the right UI.
 */
export async function getAdminSession(): Promise<AdminSession | null> {
  // Checking the session compares the token's expiry with the current time,
  // so it must run per request, never during prerendering.
  await connection();
  const supabase = await createSessionClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims?.sub) return null;

  const { data: row } = await supabase
    .from("admins")
    .select("user_id")
    .eq("user_id", claims.sub)
    .maybeSingle();

  return {
    supabase,
    userId: claims.sub,
    email: typeof claims.email === "string" ? claims.email : "",
    isAdmin: Boolean(row),
  };
}
