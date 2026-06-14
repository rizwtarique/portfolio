import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';

export const isSupabaseConfigured =
  supabaseUrl.startsWith("https://") &&
  !supabaseUrl.includes("placeholder") &&
  !supabaseUrl.includes("your-project-id") &&
  !supabaseAnonKey.includes("placeholder") &&
  !supabaseAnonKey.includes("your-supabase-anon-key");

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
