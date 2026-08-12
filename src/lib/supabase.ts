import { createClient } from "@supabase/supabase-js";

import type { Database, HighlightRow } from "@/lib/database.types";

const supabaseUrl = "https://uxysqsluwtixrmtfclwj.supabase.co";
const supabasePublishableKey = "sb_publishable_yC1mw6VtesQSj1_iDldJuA_QeOI61Te";

export const supabase = createClient<Database>(supabaseUrl, supabasePublishableKey, {
  auth: {
    persistSession: typeof window !== "undefined",
    autoRefreshToken: typeof window !== "undefined",
    detectSessionInUrl: typeof window !== "undefined",
  },
});

export async function getPublicHighlights(): Promise<HighlightRow[]> {
  const { data, error } = await supabase
    .from("sabores_highlights")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .order("updated_at", { ascending: false });

  if (error) throw error;
  return data;
}
