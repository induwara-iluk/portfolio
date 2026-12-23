"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";
import { SECTION_KEYS, type SectionKey } from "@/lib/content/types";

type Result = { ok: boolean; message: string };

async function requireAdmin() {
  const supabase = await supabaseServer();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return { supabase, ok: false as const };
  const { data: isAdmin } = await supabase.rpc("portfolio_is_admin");
  return { supabase, ok: Boolean(isAdmin) };
}

export async function saveSection(key: SectionKey, data: unknown): Promise<Result> {
  if (!SECTION_KEYS.includes(key)) return { ok: false, message: "Unknown section." };
  const { supabase, ok } = await requireAdmin();
  if (!ok) return { ok: false, message: "You are not signed in as the admin." };

  const { error } = await supabase
    .from("portfolio_content")
    .upsert({ id: key, data, updated_at: new Date().toISOString() });
  if (error) return { ok: false, message: error.message };

  revalidatePath("/");
  revalidatePath("/projects");
  return { ok: true, message: "Saved. The live site is updated." };
}

export async function deleteMessage(id: number): Promise<Result> {
  const { supabase, ok } = await requireAdmin();
  if (!ok) return { ok: false, message: "Not allowed." };
  const { error } = await supabase.from("portfolio_messages").delete().eq("id", id);
  if (error) return { ok: false, message: error.message };
  revalidatePath("/admin");
  return { ok: true, message: "Deleted." };
}

export async function signOut() {
  const supabase = await supabaseServer();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
