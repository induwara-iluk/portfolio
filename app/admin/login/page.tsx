"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/browser";

const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

export default function Login() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    const { error } = await supabaseBrowser().auth.signInWithPassword({
      email: String(f.get("email")),
      password: String(f.get("password")),
    });
    setBusy(false);
    if (error) return setError(error.message);
    router.replace("/admin");
    router.refresh();
  }

  const input = "w-full rounded-xl border border-line bg-bg px-4 py-2.5 text-sm outline-none focus:border-accent";
  return (
    <main className="grid min-h-screen place-items-center px-5">
      <div className="w-full max-w-sm rounded-3xl border border-line bg-surface p-8">
        <h1 className="text-2xl font-semibold tracking-tight">Admin sign-in</h1>
        {!configured ? (
          <p className="mt-4 text-sm text-muted">
            Supabase isn’t connected yet. Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
            <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> (see SETUP.md), then reload.
          </p>
        ) : (
          <form onSubmit={submit} className="mt-6 space-y-3">
            <input name="email" type="email" required placeholder="Email" autoComplete="username" className={input} />
            <input name="password" type="password" required placeholder="Password" autoComplete="current-password" className={input} />
            {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
            <button disabled={busy} className="w-full rounded-xl bg-accent py-2.5 text-sm font-medium text-bg disabled:opacity-60">
              {busy ? "Signing in…" : "Sign in"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
