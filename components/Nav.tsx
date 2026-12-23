import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const items = [
  { href: "/#experience", label: "Experience" },
  { href: "/#work", label: "Projects" },
  { href: "/#awards", label: "Awards" },
  { href: "/#contact", label: "Contact" },
];

export default function Nav({ name, cvUrl }: { name: string; cvUrl: string }) {
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-2xl border border-line bg-surface/80 px-4 py-2.5 shadow-sm backdrop-blur-md sm:px-6">
        <Link href="/" className="text-sm font-semibold tracking-tight">
          {name}
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <ul className="hidden items-center gap-1 md:flex">
            {items.map((i) => (
              <li key={i.href}>
                <Link
                  href={i.href}
                  className="rounded-full px-3 py-1.5 text-sm text-muted transition hover:text-ink"
                >
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle />
          {cvUrl && (
            <a
              href={cvUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-xl border border-line px-3 py-1.5 text-sm font-medium transition hover:border-accent hover:text-accent"
            >
              Résumé <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </nav>
    </header>
  );
}
