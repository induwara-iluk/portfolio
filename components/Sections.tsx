import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, Trophy } from "lucide-react";
import { Github, Linkedin, Youtube } from "./BrandIcons";
import type { SiteContent, Project } from "@/lib/content/types";
import HeroVisual from "./HeroVisual";
import RotatingWord from "./RotatingWord";
import Reveal from "./Reveal";
import RichText from "./RichText";
import ProjectFigure from "./ProjectFigure";
import ContactForm from "./ContactForm";

function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <Reveal className="mb-10">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
    </Reveal>
  );
}

export function Hero({ p }: { p: SiteContent["profile"] }) {
  const [first, ...rest] = p.name.split(" ");
  return (
    <section className="mx-auto grid max-w-5xl items-center gap-10 px-5 pt-36 pb-20 md:grid-cols-[1.15fr_1fr] md:pt-44">
      <div>
        {p.photoUrl && (
          <Image
            src={p.photoUrl}
            alt={p.name}
            width={88}
            height={88}
            className="mb-6 h-20 w-20 rounded-full border border-line object-cover"
            priority
          />
        )}
        <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
          Hi, I’m
          <br />
          <span className="text-accent">
            {first} {rest.join(" ")}.
          </span>
        </h1>
        <p className="mt-5 text-base">
          <span className="font-medium">{p.role}</span>
          <span className="mx-2 text-muted">/</span>
          <RotatingWord words={p.interests} />
        </p>
        <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-muted">
          {p.about.map((para, i) => (
            <p key={i}>
              <RichText text={para} />
            </p>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-bg transition hover:opacity-90"
          >
            {p.ctaLabel} <ArrowRight className="h-4 w-4" />
          </a>
          <Socials p={p} />
        </div>
        {p.status && (
          <p className="mt-6 inline-flex items-center gap-2 text-xs text-muted">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> {p.status}
          </p>
        )}
      </div>
      <Reveal delay={0.15} className="rounded-3xl border border-line bg-surface/60 p-4">
        <HeroVisual />
      </Reveal>
    </section>
  );
}

function Socials({ p }: { p: SiteContent["profile"] }) {
  const links = [
    { href: p.github, label: "GitHub", Icon: Github },
    { href: p.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: p.youtube, label: "YouTube", Icon: Youtube },
    { href: p.email && `mailto:${p.email}`, label: "Email", Icon: Mail },
  ].filter((l) => l.href);
  return (
    <div className="flex items-center gap-1">
      {links.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("mailto") ? undefined : "_blank"}
          rel="noreferrer"
          aria-label={label}
          className="grid h-10 w-10 place-items-center rounded-xl text-muted transition hover:bg-accent-soft hover:text-accent"
        >
          <Icon className="h-[18px] w-[18px]" />
        </a>
      ))}
      {p.kaggle && (
        <a
          href={p.kaggle}
          target="_blank"
          rel="noreferrer"
          className="rounded-xl px-2 py-2 text-sm font-semibold text-muted transition hover:bg-accent-soft hover:text-accent"
        >
          Kaggle
        </a>
      )}
      {p.scholar && (
        <a href={p.scholar} target="_blank" rel="noreferrer" className="rounded-xl px-2 py-2 text-sm font-semibold text-muted hover:text-accent">
          Scholar
        </a>
      )}
    </div>
  );
}

export function ExperienceSection({ items }: { items: SiteContent["experience"] }) {
  const list = items.filter((e) => !e.hidden);
  if (!list.length) return null;
  return (
    <section id="experience" className="mx-auto max-w-5xl px-5 py-20">
      <SectionHead eyebrow="Experience" title="Where I’ve worked" />
      <ol className="relative border-l border-line">
        {list.map((e, i) => (
          <Reveal key={e.id} delay={i * 0.04}>
            <li className="relative pb-10 pl-8 last:pb-0">
              <span className="absolute top-1.5 -left-[5px] h-[9px] w-[9px] rounded-full bg-accent ring-4 ring-bg" />
              <p className="font-mono text-xs uppercase tracking-wider text-muted">
                {[e.start, e.end].filter(Boolean).join(" — ")}
                {e.location && <span> · {e.location}</span>}
              </p>
              <h3 className="mt-1 text-lg font-semibold">{e.role}</h3>
              <p className="text-sm text-accent">{e.org}</p>
              <p className="mt-2 max-w-2xl text-[15px] text-muted">{e.summary}</p>
              {e.bullets.length > 0 && (
                <details className="group mt-2 max-w-2xl">
                  <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-sm font-medium text-ink/80 hover:text-accent">
                    Details <ChevronDown className="h-4 w-4 transition group-open:rotate-180" />
                  </summary>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-muted">
                    {e.bullets.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>
                </details>
              )}
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

export function ProjectCard({ p, index, large }: { p: Project; index: number; large?: boolean }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-lg">
      <div className={`relative border-b border-line bg-bg/60 ${large ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
        {p.image ? (
          <Image src={p.image} alt={p.title} fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
        ) : (
          <ProjectFigure figure={p.figure} />
        )}
        <span className="absolute top-3 left-3 rounded-full bg-surface/90 px-2.5 py-1 font-mono text-[10px] tracking-wider text-muted uppercase">
          {String(index + 1).padStart(2, "0")} · {p.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold tracking-tight">{p.title}</h3>
        {p.role && <p className="mt-1 text-xs text-muted">{p.role}{p.year && ` · ${p.year}`}</p>}
        <p className="mt-3 text-[15px] leading-relaxed text-muted">{large ? p.description || p.summary : p.summary}</p>
        <div className="mt-auto pt-5">
          <div className="flex flex-wrap gap-1.5">
            {p.tags.map((t) => (
              <span key={t} className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[11px] text-accent">
                {t}
              </span>
            ))}
          </div>
          {p.links.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-3">
              {p.links.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
                  {l.label} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection({ items }: { items: SiteContent["projects"] }) {
  const visible = items.filter((p) => !p.hidden);
  const featured = visible.filter((p) => p.featured);
  const shown = featured.length ? featured : visible.slice(0, 4);
  return (
    <section id="work" className="mx-auto max-w-5xl px-5 py-20">
      <SectionHead eyebrow="Work" title="Featured projects" />
      <div className="grid gap-6 md:grid-cols-2">
        {shown.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.08}>
            <ProjectCard p={p} index={i} />
          </Reveal>
        ))}
      </div>
      {visible.length > shown.length && (
        <div className="mt-10 text-center">
          <Link href="/projects" className="inline-flex items-center gap-2 rounded-xl border border-line px-5 py-2.5 text-sm font-medium transition hover:border-accent hover:text-accent">
            All {visible.length} projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </section>
  );
}

export function SkillsSection({ groups, title }: { groups: SiteContent["skills"]; title: string }) {
  if (!groups.length) return null;
  return (
    <section id="skills" className="mx-auto max-w-5xl px-5 py-20">
      <SectionHead eyebrow="Skills" title={title} />
      <div className="grid gap-6 sm:grid-cols-2">
        {groups.map((g, i) => (
          <Reveal key={g.id} delay={(i % 2) * 0.06}>
            <div className="h-full rounded-2xl border border-line bg-surface p-5">
              <h3 className="text-sm font-semibold">{g.name}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span key={s} className="rounded-lg border border-line px-2.5 py-1 text-sm text-muted">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function EducationSection({ items, coursework }: { items: SiteContent["education"]; coursework: string[] }) {
  if (!items.length) return null;
  return (
    <section id="education" className="mx-auto max-w-5xl px-5 py-20">
      <SectionHead eyebrow="Education" title="Where I studied" />
      <div className="divide-y divide-line rounded-2xl border border-line bg-surface">
        {items.map((e) => (
          <Reveal key={e.id}>
            <div className="grid gap-2 p-6 sm:grid-cols-[180px_1fr]">
              <p className="font-mono text-xs uppercase tracking-wider text-muted">{e.years}</p>
              <div>
                <h3 className="font-semibold">{e.institution}</h3>
                <p className="text-sm text-accent">{e.qualification}</p>
                {e.highlights.length > 0 && (
                  <p className="mt-2 text-sm text-muted">{e.highlights.join(" · ")}</p>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      {coursework.length > 0 && (
        <Reveal className="mt-6">
          <p className="text-sm text-muted">
            <span className="font-medium text-ink">Relevant coursework: </span>
            {coursework.join(", ")}.
          </p>
        </Reveal>
      )}
    </section>
  );
}

export function AwardsSection({ items }: { items: SiteContent["awards"] }) {
  if (!items.length) return null;
  return (
    <section id="awards" className="mx-auto max-w-5xl px-5 py-20">
      <SectionHead eyebrow="Recognition" title="Awards & achievements" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((a, i) => (
          <Reveal key={a.id} delay={(i % 3) * 0.05}>
            <div className="flex h-full flex-col rounded-2xl border border-line bg-surface p-5">
              <div className="flex items-center justify-between">
                <Trophy className="h-5 w-5 text-accent" />
                <span className="font-mono text-xs text-muted">{a.year}</span>
              </div>
              <p className="mt-4 text-sm font-semibold text-accent">{a.result}</p>
              <h3 className="mt-1 font-semibold leading-snug">{a.title}</h3>
              {a.forWhat && <p className="mt-2 text-sm text-muted">{a.forWhat}</p>}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function VolunteeringSection({ items }: { items: SiteContent["volunteering"] }) {
  if (!items.length) return null;
  return (
    <section id="community" className="mx-auto max-w-5xl px-5 py-20">
      <SectionHead eyebrow="Community" title="Volunteering & teaching" />
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((v) => (
          <Reveal key={v.id}>
            <div className="h-full rounded-2xl border border-line bg-surface p-5">
              <h3 className="font-semibold">{v.org}</h3>
              <p className="text-sm text-accent">
                {v.role}
                {v.years && <span className="text-muted"> · {v.years}</span>}
              </p>
              <p className="mt-2 text-sm text-muted">{v.summary}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ContactSection({ p }: { p: SiteContent["profile"] }) {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-5 py-24">
      <div className="grid gap-10 rounded-3xl border border-line bg-surface p-8 sm:p-12 md:grid-cols-2">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Contact</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Get in touch</h2>
          <p className="mt-4 text-muted">{p.contactTagline}</p>
          {p.email && (
            <a href={`mailto:${p.email}`} className="mt-6 inline-flex items-center gap-2 font-medium text-accent hover:underline">
              <Mail className="h-4 w-4" /> {p.email}
            </a>
          )}
          <div className="mt-4">
            <Socials p={p} />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm email={p.email} />
        </Reveal>
      </div>
    </section>
  );
}

export function Footer({ name }: { name: string }) {
  return (
    <footer className="mx-auto max-w-5xl px-5 pb-10 text-center text-xs text-muted">
      © {new Date().getFullYear()} {name}
    </footer>
  );
}
