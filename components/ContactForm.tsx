"use client";
import { useActionState } from "react";
import { Send } from "lucide-react";
import { sendMessage, type ContactState } from "@/app/actions/contact";

const field =
  "w-full rounded-xl border border-line bg-bg px-4 py-2.5 text-sm outline-none transition placeholder:text-muted/70 focus:border-accent";

export default function ContactForm({ email }: { email: string }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, null);

  if (state?.ok) {
    return (
      <div className="grid h-full place-items-center rounded-2xl border border-line bg-bg p-8 text-center text-sm">
        {state.message}
      </div>
    );
  }
  return (
    <form action={action} className="space-y-3">
      <input name="name" required placeholder="Your name" className={field} autoComplete="name" />
      <input name="email" type="email" required placeholder="Your email" className={field} autoComplete="email" />
      <textarea name="message" required rows={5} placeholder="Your message" className={field} />
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {state && !state.ok && (
        <p className="text-sm text-red-600 dark:text-red-400">
          {state.message} {email && <a className="underline" href={`mailto:${email}`}>{email}</a>}
        </p>
      )}
      <button
        disabled={pending}
        className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-bg transition hover:opacity-90 disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send message"} <Send className="h-4 w-4" />
      </button>
    </form>
  );
}
