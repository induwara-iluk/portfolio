import type { Metadata } from "next";
import { getContent } from "@/lib/content/get";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import { Footer, ProjectCard } from "@/components/Sections";

export const revalidate = 60;
export const metadata: Metadata = { title: "Projects — Induwara Ilukkumbura" };

export default async function ProjectsPage() {
  const c = await getContent();
  const list = c.projects.filter((p) => !p.hidden);
  return (
    <>
      <Nav name={c.profile.name} cvUrl={c.profile.cvUrl} />
      <main className="mx-auto max-w-5xl px-5 pt-36 pb-20">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Work</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">All projects</h1>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {list.map((p, i) => (
            <Reveal key={p.id} delay={(i % 2) * 0.06}>
              <ProjectCard p={p} index={i} large />
            </Reveal>
          ))}
        </div>
      </main>
      <Footer name={c.profile.name} />
    </>
  );
}
