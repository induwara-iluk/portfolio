import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { supabaseConfigured, supabaseServer } from "@/lib/supabase/server";
import { getContent } from "@/lib/content/get";
import AdminApp, { type Message } from "@/components/admin/AdminApp";
import { signOut } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin", robots: { index: false } };

export default async function AdminPage() {
  if (!supabaseConfigured) {
    // Local preview of the editor before Supabase is connected. Never in production.
    if (process.env.NODE_ENV === "development") {
      return <AdminApp initial={await getContent()} messages={[]} email="preview (not signed in)" demo />;
    }
    redirect("/admin/login");
  }
  const supabase = await supabaseServer();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect("/admin/login");

  const { data: isAdmin } = await supabase.rpc("portfolio_is_admin");
  if (!isAdmin) {
    return (
      <main className="grid min-h-screen place-items-center px-5 text-center">
        <div>
          <p className="text-lg font-semibold">This account isn’t an admin.</p>
          <p className="mt-2 text-sm text-muted">
            Signed in as {auth.user.email}. Add this email to the <code>portfolio_admins</code> table (SETUP.md, step 2).
          </p>
          <form action={signOut} className="mt-6">
            <button className="rounded-xl border border-line px-4 py-2 text-sm">Sign out</button>
          </form>
        </div>
      </main>
    );
  }

  const [content, { data: messages }] = await Promise.all([
    getContent(),
    supabase.from("portfolio_messages").select("id, name, email, body, created_at").order("created_at", { ascending: false }),
  ]);

  return <AdminApp initial={content} messages={(messages ?? []) as Message[]} email={auth.user.email ?? ""} />;
}
