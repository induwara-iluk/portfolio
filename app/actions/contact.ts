"use server";
import { supabaseConfigured, supabasePublic } from "@/lib/supabase/server";

export type ContactState = { ok: boolean; message: string } | null;

export async function sendMessage(_: ContactState, form: FormData): Promise<ContactState> {
  // Honeypot: real visitors never see or fill this field.
  if (String(form.get("website") ?? "").trim()) return { ok: true, message: "Thanks!" };

  const name = String(form.get("name") ?? "").trim().slice(0, 120);
  const email = String(form.get("email") ?? "").trim().slice(0, 200);
  const body = String(form.get("message") ?? "").trim().slice(0, 5000);

  if (!name || !body || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, message: "Please add your name, a valid email and a message." };
  }
  if (!supabaseConfigured) {
    return { ok: false, message: "The contact form isn’t connected yet. Please email me directly." };
  }
  const { error } = await supabasePublic().from("portfolio_messages").insert({ name, email, body });
  if (error) {
    console.error(error);
    return { ok: false, message: "Something went wrong. Please email me directly." };
  }
  return { ok: true, message: "Thanks! Your message was sent. I’ll reply by email." };
}
