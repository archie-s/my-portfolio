import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import RevealText from "@/components/RevealText";
import Contact from "@/components/Contact";
import CardArt from "@/components/CardArt";
import RepoCard from "@/components/RepoCard";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

// Static export: only the slugs above exist; anything else is a 404.
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-svh" />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: { params: PageProps<"/work/[slug]">["params"] }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <article>
      <header className="grid-12 min-h-[55svh] content-end gap-y-8 pb-10 pt-28 md:min-h-[80svh] md:pt-32">
        <p className="col-span-12 font-mono text-xs uppercase tracking-widest text-muted">
          {String(index + 1).padStart(2, "0")} — {project.category}
        </p>
        <RevealText
          as="h1"
          onScroll={false}
          className="col-span-12 font-display text-[12vw] md:text-[9vw] leading-[0.85] uppercase tracking-tighter"
        >
          {project.title}
        </RevealText>
        <dl className="col-span-12 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-line pt-6 font-mono text-xs uppercase tracking-widest">
          <div>
            <dt className="text-muted">Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt className="text-muted">Year</dt>
            <dd>{project.year ?? "Ongoing"}</dd>
          </div>
          <div>
            <dt className="text-muted">Stack</dt>
            <dd>{project.stack.join(", ")}</dd>
          </div>
          <div>
            <dt className="text-muted">Links</dt>
            <dd className="flex gap-4">
              {project.links.live && <a href={project.links.live} target="_blank" rel="noreferrer" className="hover:text-accent">Live ↗</a>}
              {project.links.repo && <a href={project.links.repo} target="_blank" rel="noreferrer" className="hover:text-accent">Code ↗</a>}
            </dd>
          </div>
        </dl>
      </header>

      <div
        className="relative mx-[var(--gutter)] aspect-video overflow-hidden rounded-sm text-black/50"
        style={{ background: `linear-gradient(135deg, ${project.color}, #0b0b0b 120%)` }}
        role="img"
        aria-label={`${project.title} cover`}
      >
        <CardArt seed={project.slug} variant={index} className="absolute inset-0 size-full" />
        {project.highlight && (
          <div className="absolute bottom-0 left-0 p-6 md:p-10 text-black">
            <p className="font-display text-[11vw] md:text-[6.5vw] uppercase leading-[0.85] tracking-tighter">{project.highlight.value}</p>
            <p className="mt-2 font-mono text-xs uppercase tracking-widest">{project.highlight.label}</p>
          </div>
        )}
      </div>

      <div className="grid-12 gap-y-16 py-24">
        <RevealText as="p" className="col-span-12 md:col-span-8 font-display text-2xl md:text-4xl leading-tight tracking-tight">
          {project.summary}
        </RevealText>

        <ol className="col-span-12 grid gap-px border border-line bg-line md:grid-cols-3">
          {project.sections.map((s, i) => (
            <li key={s.heading} className="bg-bg p-6 md:p-8">
              <p className="flex justify-between font-mono text-xs uppercase tracking-widest">
                <span className="text-accent">{s.heading}</span>
                <span className="text-muted">{String(i + 1).padStart(2, "0")}</span>
              </p>
              <p className="mt-10 text-base md:text-lg leading-snug">{s.body}</p>
            </li>
          ))}
        </ol>

        {(project.links.repo || project.links.live) && (
          <div className="col-span-12 grid gap-4 md:grid-cols-2">
            {project.links.repo && <RepoCard repo={project.links.repo} languages={project.languages} />}
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
                data-cursor="Visit"
                className="group flex items-center justify-between rounded-md border border-line p-5 font-mono text-sm transition-colors hover:border-accent hover:bg-accent hover:text-bg"
              >
                <span>{project.links.live.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
                <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">Live ↗</span>
              </a>
            )}
          </div>
        )}
      </div>

      <Link href={`/work/${next.slug}`} prefetch className="group grid-12 border-t border-line py-20">
        <span className="col-span-12 font-mono text-xs uppercase tracking-widest text-muted">Next project</span>
        <span className="col-span-12 font-display text-[10vw] md:text-[7vw] leading-none uppercase tracking-tighter transition-colors group-hover:text-accent">
          {next.title} →
        </span>
      </Link>
      <Contact />
    </article>
  );
}
