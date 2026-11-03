"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { experience, site } from "@/data/site";
import SectionHeader from "@/components/SectionHeader";

/** Accordion-style experience timeline; a progress line draws as you scroll. */
export default function Experience() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-line]",
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-list]", start: "top 70%", end: "bottom 60%", scrub: true } },
      );
    },
    { scope: root },
  );

  const toggle = (i: number) => setOpen((cur) => (cur === i ? -1 : i));

  return (
    <section id="experience" ref={root} className="grid-12 section-y gap-y-12">
      <SectionHeader
        index="04"
        label="Experience"
        title="Where I've shipped"
        aside={
          <span className="hidden text-right text-muted md:inline">
            {site.education.degree} · {site.education.school}
          </span>
        }
      />

      <ol data-list className="relative col-span-12 border-t border-line">
        <span data-line aria-hidden className="absolute left-0 top-0 h-full w-px origin-top bg-accent" />
        {experience.map((job, i) => {
          const isOpen = open === i;
          return (
            <li key={job.role + job.period} className="border-b border-line">
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
                className="grid w-full grid-cols-12 items-baseline gap-x-[var(--col-gap)] py-6 pl-6 text-left"
              >
                <span className="col-span-12 md:col-span-5 font-display text-xl md:text-3xl uppercase tracking-tight">{job.role}</span>
                <span className="col-span-8 md:col-span-4 font-mono text-xs uppercase tracking-widest">
                  <span className="text-accent">{job.company}</span>
                  <span className="text-muted"> — {job.team}</span>
                </span>
                <span className="col-span-3 md:col-span-2 text-right font-mono text-xs uppercase tracking-widest text-muted">{job.period}</span>
                <span aria-hidden className={`col-span-1 text-right font-mono text-lg transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`}>
                  +
                </span>
              </button>
              <div className={`grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <ul className="overflow-hidden pl-6 md:ml-[41.66%] md:pl-0">
                  {job.points.map((pt) => (
                    <li key={pt} className="flex gap-3 pb-3 text-base leading-snug text-fg/80 last:pb-8">
                      <span className="text-accent">→</span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
