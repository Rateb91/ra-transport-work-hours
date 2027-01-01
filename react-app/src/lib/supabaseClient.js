import { createClient } from '@supabase/supabase-js';

// These are the same public Supabase project settings used by the existing app.
// The publishable/anon key is intended for browser use; database access remains
// governed by Supabase Auth and Row Level Security policies.
const SUPABASE_URL = 'https://mdxmozjfsoxpwyddrdpe.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_N_S8k2J3SG9NElhjYwL_dQ_1px1jQ69';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  }
});
