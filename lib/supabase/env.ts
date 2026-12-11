/**
 * Supabase connection settings. Both values are public (safe in the browser):
 * row level security in the database decides what each visitor may do.
 */
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "";

/** False until the env vars are set; the site then shows the built-in content. */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

/** Storage bucket for images uploaded through the admin. */
export const MEDIA_BUCKET = "media";
