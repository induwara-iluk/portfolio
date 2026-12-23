"use client";
import { useState, useTransition } from "react";
import { ArrowDown, ArrowUp, ExternalLink, Inbox, LogOut, Plus, Trash2, Upload } from "lucide-react";
import type { SectionKey, SiteContent } from "@/lib/content/types";
import { blankItem, sections, type Field, type SectionDef } from "@/lib/content/schema";
import { deleteMessage, saveSection, signOut } from "@/app/admin/actions";
import { supabaseBrowser } from "@/lib/supabase/browser";

export type Message = { id: number; name: string; email: string; body: string; created_at: string };
type Item = Record<string, unknown>;

const input =
  "w-full rounded-lg border border-line bg-bg px-3 py-2 text-sm outline-none transition focus:border-accent";

export default function AdminApp({
  initial,
  messages,
  email,
  demo = false,
}: {
  initial: SiteContent;
  messages: Message[];
  email: string;
  demo?: boolean;
}) {
  const [content, setContent] = useState<SiteContent>(initial);
  const [tab, setTab] = useState<SectionKey | "inbox">("profile");
  const [dirty, setDirty] = useState<Partial<Record<SectionKey, boolean>>>({});
  const [toast, setToast] = useState<{ ok: boolean; message: string } | null>(null);
  const [pending, start] = useTransition();
  const [inbox, setInbox] = useState(messages);

  const def = sections.find((s) => s.key === tab);

  function update(key: SectionKey, value: unknown) {
    setContent((c) => ({ ...c, [key]: value }));
    setDirty((d) => ({ ...d, [key]: true }));
  }

  function save(key: SectionKey) {
    if (demo) return setToast({ ok: false, message: "Preview mode: connect Supabase to save (see SETUP.md)." });
    start(async () => {
      const res = await saveSection(key, clean(content[key]));
      setToast(res);
      if (res.ok) setDirty((d) => ({ ...d, [key]: false }));
    });
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-line bg-surface/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
          <p className="text-sm font-semibold">
            Portfolio admin {demo && <span className="ml-2 rounded bg-amber-500/20 px-2 py-0.5 text-xs text-amber-600">preview</span>}
          </p>
          <div className="flex items-center gap-2 text-sm">
            <span className="hidden text-muted sm:inline">{email}</span>
            <a href="/" target="_blank" className="inline-flex items-center gap-1 rounded-lg border border-line px-3 py-1.5 hover:border-accent">
              View site <ExternalLink className="h-3.5 w-3.5" />
            </a>
            {!demo && (
              <form action={signOut}>
                <button className="inline-flex items-center gap-1 rounded-lg border border-line px-3 py-1.5 hover:border-accent">
                  <LogOut className="h-3.5 w-3.5" /> Sign out
                </button>
              </form>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-6 md:grid-cols-[200px_1fr]">
        <nav className="flex gap-1 overflow-x-auto md:flex-col">
          {sections.map((s) => (
            <button
              key={s.key}
              onClick={() => setTab(s.key)}
              className={`flex items-center justify-between rounded-lg px-3 py-2 text-left text-sm whitespace-nowrap ${
                tab === s.key ? "bg-accent-soft font-medium text-accent" : "text-muted hover:bg-accent-soft/60"
              }`}
            >
              {s.label}
              {dirty[s.key] && <span className="ml-2 h-2 w-2 rounded-full bg-amber-500" title="Unsaved changes" />}
            </button>
          ))}
          <button
            onClick={() => setTab("inbox")}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm whitespace-nowrap ${
              tab === "inbox" ? "bg-accent-soft font-medium text-accent" : "text-muted hover:bg-accent-soft/60"
            }`}
          >
            <Inbox className="h-4 w-4" /> Messages
            {inbox.length > 0 && <span className="rounded-full bg-accent px-1.5 text-xs text-bg">{inbox.length}</span>}
          </button>
        </nav>

        <section className="min-w-0">
          {tab === "inbox" ? (
            <InboxView
              items={inbox}
              onDelete={(id) =>
                start(async () => {
                  const res = await deleteMessage(id);
                  setToast(res);
                  if (res.ok) setInbox((m) => m.filter((x) => x.id !== id));
                })
              }
            />
          ) : (
            def && (
              <>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h1 className="text-xl font-semibold">{def.label}</h1>
                  <button
                    onClick={() => save(def.key)}
                    disabled={pending}
                    className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-bg disabled:opacity-60"
                  >
                    {pending ? "Saving…" : "Save changes"}
                  </button>
                </div>
                {def.list ? (
                  <ListEditor def={def} items={content[def.key] as Item[]} onChange={(v) => update(def.key, v)} />
                ) : (
                  <div className="space-y-4 rounded-2xl border border-line bg-surface p-5">
                    {def.fields.map((f) => (
                      <FieldInput
                        key={f.key}
                        field={f}
                        value={(content[def.key] as Item)[f.key]}
                        onChange={(v) => update(def.key, { ...(content[def.key] as Item), [f.key]: v })}
                      />
                    ))}
                  </div>
                )}
              </>
            )
          )}
        </section>
      </div>

      {toast && (
        <div
          role="status"
          onClick={() => setToast(null)}
          className={`fixed right-5 bottom-5 z-30 max-w-sm cursor-pointer rounded-xl px-4 py-3 text-sm shadow-lg ${
            toast.ok ? "bg-emerald-600 text-white" : "bg-red-600 text-white"
          }`}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}

function ListEditor({ def, items, onChange }: { def: SectionDef; items: Item[]; onChange: (v: Item[]) => void }) {
  const [open, setOpen] = useState<string | null>(null);
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted">Items show on the site in this order. Use the arrows to reorder.</p>
      {items.map((item, i) => {
        const id = String(item.id);
        const isOpen = open === id;
        return (
          <div key={id} className="rounded-2xl border border-line bg-surface">
            <div className="flex items-center gap-2 px-4 py-3">
              <button onClick={() => setOpen(isOpen ? null : id)} className="min-w-0 flex-1 truncate text-left text-sm font-medium">
                {String(item[def.titleKey ?? "id"] || "Untitled")}
                {Boolean(item.hidden) && <span className="ml-2 text-xs text-muted">(hidden)</span>}
                {Boolean(item.featured) && <span className="ml-2 text-xs text-accent">★ featured</span>}
              </button>
              <IconBtn label="Move up" onClick={() => move(i, -1)}><ArrowUp className="h-4 w-4" /></IconBtn>
              <IconBtn label="Move down" onClick={() => move(i, 1)}><ArrowDown className="h-4 w-4" /></IconBtn>
              <IconBtn
                label="Delete"
                onClick={() => {
                  if (confirm(`Delete “${String(item[def.titleKey ?? "id"] || "this item")}”? It disappears after you save.`))
                    onChange(items.filter((_, k) => k !== i));
                }}
              >
                <Trash2 className="h-4 w-4" />
              </IconBtn>
            </div>
            {isOpen && (
              <div className="space-y-4 border-t border-line p-4">
                {def.fields.map((f) => (
                  <FieldInput
                    key={f.key}
                    field={f}
                    value={item[f.key]}
                    onChange={(v) => onChange(items.map((x, k) => (k === i ? { ...x, [f.key]: v } : x)))}
                  />
                ))}
              </div>
            )}
          </div>
        );
      })}
      <button
        onClick={() => {
          const item = blankItem(def);
          onChange([item, ...items]);
          setOpen(String(item.id));
        }}
        className="inline-flex items-center gap-2 rounded-lg border border-dashed border-line px-4 py-2 text-sm text-muted hover:border-accent hover:text-accent"
      >
        <Plus className="h-4 w-4" /> Add {def.label.toLowerCase().replace(/s$/, "")}
      </button>
    </div>
  );
}

function IconBtn({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button aria-label={label} title={label} onClick={onClick} className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-accent-soft hover:text-ink">
      {children}
    </button>
  );
}

function FieldInput({ field, value, onChange }: { field: Field; value: unknown; onChange: (v: unknown) => void }) {
  const label = (
    <span className="mb-1 block text-sm font-medium">
      {field.label}
      {field.help && <span className="ml-2 font-normal text-muted">{field.help}</span>}
    </span>
  );
  switch (field.type) {
    case "bool":
      return (
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-[var(--accent)]" />
          {field.label}
        </label>
      );
    case "textarea":
      return (
        <label className="block">
          {label}
          <textarea rows={3} className={input} value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} />
        </label>
      );
    case "lines":
      return (
        <label className="block">
          {label}
          <textarea
            rows={Math.min(10, Math.max(3, ((value as string[]) ?? []).length + 1))}
            className={input}
            value={((value as string[]) ?? []).join("\n")}
            onChange={(e) => onChange(e.target.value.split("\n"))}
          />
        </label>
      );
    case "links":
      return <LinksInput label={label} value={(value as { label: string; url: string }[]) ?? []} onChange={onChange} />;
    case "select":
      return (
        <label className="block">
          {label}
          <select className={input} value={String(value ?? "")} onChange={(e) => onChange(e.target.value)}>
            {field.options?.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
      );
    case "image":
    case "file":
      return <UploadInput label={label} value={String(value ?? "")} onChange={onChange} accept={field.type === "image" ? "image/*" : "application/pdf"} />;
    default:
      return (
        <label className="block">
          {label}
          <input className={input} value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} />
        </label>
      );
  }
}

function LinksInput({ label, value, onChange }: { label: React.ReactNode; value: { label: string; url: string }[]; onChange: (v: unknown) => void }) {
  const [raw, setRaw] = useState(value.map((l) => `${l.label} | ${l.url}`).join("\n"));
  return (
    <label className="block">
      {label}
      <textarea
        rows={3}
        className={input}
        value={raw}
        placeholder="GitHub | https://github.com/…"
        onChange={(e) => {
          setRaw(e.target.value);
          onChange(
            e.target.value
              .split("\n")
              .map((line) => {
                const [l, ...rest] = line.split("|");
                const url = rest.join("|").trim();
                return { label: l.trim() || url, url };
              })
              .filter((l) => l.url),
          );
        }}
      />
    </label>
  );
}

function UploadInput({ label, value, onChange, accept }: { label: React.ReactNode; value: string; onChange: (v: unknown) => void; accept: string }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function upload(file: File) {
    setBusy(true);
    setErr("");
    try {
      const supabase = supabaseBrowser();
      const path = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
      const { error } = await supabase.storage.from("portfolio-media").upload(path, file, { upsert: false });
      if (error) throw error;
      onChange(supabase.storage.from("portfolio-media").getPublicUrl(path).data.publicUrl);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div>
      {label}
      <div className="flex flex-wrap items-center gap-3">
        {value && accept.startsWith("image") && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="h-14 w-14 rounded-lg border border-line object-cover" />
        )}
        <input className={`${input} min-w-0 flex-1`} value={value} onChange={(e) => onChange(e.target.value)} placeholder="Upload a file or paste a URL" />
        <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-line px-3 py-2 text-sm hover:border-accent">
          <Upload className="h-4 w-4" /> {busy ? "Uploading…" : "Upload"}
          <input type="file" accept={accept} className="hidden" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
        </label>
        {value && (
          <button onClick={() => onChange("")} className="text-sm text-muted hover:text-red-500">
            Remove
          </button>
        )}
      </div>
      {err && <p className="mt-1 text-sm text-red-500">{err}</p>}
    </div>
  );
}

function InboxView({ items, onDelete }: { items: Message[]; onDelete: (id: number) => void }) {
  if (!items.length) return <p className="text-sm text-muted">No messages yet. Messages from the contact form show up here.</p>;
  return (
    <div className="space-y-3">
      <h1 className="mb-4 text-xl font-semibold">Messages</h1>
      {items.map((m) => (
        <div key={m.id} className="rounded-2xl border border-line bg-surface p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-medium">{m.name}</p>
              <a href={`mailto:${m.email}`} className="text-sm text-accent hover:underline">{m.email}</a>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted">{new Date(m.created_at).toLocaleString()}</span>
              <IconBtn label="Delete message" onClick={() => confirm("Delete this message permanently?") && onDelete(m.id)}>
                <Trash2 className="h-4 w-4" />
              </IconBtn>
            </div>
          </div>
          <p className="mt-3 text-sm whitespace-pre-wrap text-muted">{m.body}</p>
        </div>
      ))}
    </div>
  );
}

/** Drops blank lines from list fields before saving. */
function clean(v: unknown): unknown {
  if (Array.isArray(v)) {
    return v
      .map(clean)
      .filter((x) => !(typeof x === "string" && x.trim() === ""));
  }
  if (v && typeof v === "object") {
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, typeof x === "string" ? x.trim() : clean(x)]));
  }
  return v;
}
