import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export async function fetchWatchlistFromSupabase() {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("watchlist")
    .select("symbol,name")
    .order("symbol", { ascending: true });
  if (error) return [];
  return data ?? [];
}
