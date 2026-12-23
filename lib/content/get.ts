import { seed } from "./seed";
import { SECTION_KEYS, type SiteContent } from "./types";
import { supabaseConfigured, supabasePublic } from "../supabase/server";

/**
 * Loads every section from Supabase. A section that was never saved from
 * /admin (or any section, when Supabase is not set up) falls back to the seed.
 */
export async function getContent(): Promise<SiteContent> {
  const content = structuredClone(seed);
  if (!supabaseConfigured) return content;
  try {
    const { data, error } = await supabasePublic()
      .from("portfolio_content")
      .select("id, data")
      .in("id", SECTION_KEYS);
    if (error) throw error;
    for (const row of data ?? []) {
      if ((SECTION_KEYS as string[]).includes(row.id) && row.data != null) {
        (content as Record<string, unknown>)[row.id] =
          row.id === "profile" ? { ...seed.profile, ...row.data } : row.data;
      }
    }
  } catch (e) {
    console.error("Could not load content from Supabase; using starter content.", e);
  }
  return content;
}
