import Link from "next/link";
import { impactPillars } from "@/data/site";
import SectionHeader from "@/components/SectionHeader";
import ImpactGraphic from "@/components/ImpactGraphic";

const chip =
  "inline-flex items-center rounded-full border border-fg/40 px-3 py-1.5 pointer-coarse:min-h-11 pointer-coarse:px-4 font-mono text-[11px] uppercase tracking-widest transition-colors hover:border-accent hover:bg-accent hover:text-bg";

/** Impact beyond any one job: mentorship, ventures, art × tech. */
export default function Impact() {
  return (
    <section id="impact" aria-labelledby="impact-title" className="grid-12 section-y gap-y-12">
      <SectionHeader index="01" label="Impact" title="Beyond the job" id="impact-title" />

      <div className="col-span-12 grid gap-x-[var(--col-gap)] gap-y-14 md:grid-cols-3">
        {impactPillars.map((p, i) => (
          <article key={p.kicker} className="flex flex-col">
            <ImpactGraphic kind={p.graphic} />
            <p className="mt-6 flex justify-between font-mono text-xs uppercase tracking-widest">
              <span className="text-accent">{p.kicker}</span>
              <span className="text-muted">{String(i + 1).padStart(2, "0")}</span>
            </p>
            <h3 className="mt-3 font-display text-2xl uppercase leading-[0.95] tracking-tight">{p.title}</h3>
            <p className="mt-2 text-fg/70">{p.line}</p>
            {p.links.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.links.map((l) => (
                  <li key={l.href}>
                    {l.external ? (
                      <a href={l.href} target="_blank" rel="noreferrer" className={chip}>
                        {l.label} ↗
                      </a>
                    ) : (
                      <Link href={l.href} className={chip}>
                        {l.label} →
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
