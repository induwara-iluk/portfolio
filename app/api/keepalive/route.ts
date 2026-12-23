import { NextResponse } from "next/server";
import { supabaseConfigured, supabasePublic } from "@/lib/supabase/server";

// Called once a day by Vercel Cron (vercel.json) so the free Supabase
// project never counts as inactive and gets paused.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  if (!supabaseConfigured) return NextResponse.json({ ok: false, reason: "not configured" });
  const { error } = await supabasePublic().from("portfolio_content").select("id").limit(1);
  return NextResponse.json({ ok: !error, at: new Date().toISOString() });
}
