import { createClient, type SupabaseClient, type User } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
export const supabaseConfigError =
  "Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your environment.";

export const supabase: SupabaseClient = createClient(
  supabaseUrl || "https://placeholder.supabase.co",
  supabaseAnonKey || "placeholder-anon-key",
  {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    // Required for the OAuth redirect flow (handleGoogleSignIn) to pick
    // up the access token from the URL hash when Google redirects back.
    detectSessionInUrl: true,
  },
  }
);

// Fields Google *can* send back via user_metadata. Marked optional
// because Supabase doesn't guarantee every field is populated, and a
// user who signed up with email/password will have none of them.
export interface GoogleUserMetadata {
  avatar_url?: string;
  email?: string;
  email_verified?: boolean;
  full_name?: string;
  iss?: string;
  name?: string;
  picture?: string;
  provider_id?: string;
  sub?: string;
}

// A Supabase User whose metadata *may* contain Google fields.
// Kept optional (see GoogleUserMetadata) so consumers are forced to
// handle the "field missing" case rather than assuming every signed-in
// user came from Google.
export type AuthenticatedGoogleUser = User & {
  user_metadata: GoogleUserMetadata;
};
