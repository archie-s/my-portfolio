"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { awards, certifications } from "@/data/site";
import SectionHeader from "@/components/SectionHeader";
import { whileVisible } from "@/lib/visibility";

// Classic podium order: 2nd | 1st | 3rd
const ORDER = [2, 1, 3];
const HEIGHTS: Record<number, string> = { 1: "h-56 md:h-72", 2: "h-40 md:h-52", 3: "h-28 md:h-40" };

export default function Recognition() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: "[data-podium]", start: "top 80%", once: true } });
      tl.from("[data-bar]", { scaleY: 0, transformOrigin: "50% 100%", duration: 1.1, ease: "expo.out", stagger: 0.12 })
        .from("[data-medal]", { y: -120, autoAlpha: 0, rotation: -180, duration: 0.9, ease: "bounce.out", stagger: 0.12 }, "-=0.6")
        .from("[data-cert]", { y: 20, autoAlpha: 0, duration: 0.5, stagger: 0.06, ease: "power3.out" }, "-=0.4")
        // Idle swing starts only after the medals have landed, so the two tweens never fight over rotation.
        .add(() => {
          const swing = gsap.fromTo("[data-medal]", { rotation: -6 }, { rotation: 6, yoyo: true, repeat: -1, duration: 1.6, ease: "sine.inOut", stagger: 0.3 });
          whileVisible(root.current!, [swing]);
        });
    },
    { scope: root },
  );

  const byRank = Object.fromEntries(awards.map((a) => [a.rank, a]));

  return (
    <section ref={root} aria-labelledby="recognition" className="grid-12 section-y gap-y-12">
      <SectionHeader index="07" label="Recognition" title="On the podium" id="recognition" />

      <div data-podium className="col-span-12 md:col-span-9 md:col-start-4 grid grid-cols-3 items-end gap-2 md:gap-4">
        {ORDER.map((rank) => {
          const a = byRank[rank];
          return (
            <Link key={a.project} href={`/work/${a.slug}`} className="group flex flex-col items-center text-center" data-cursor="Open">
              <span
                data-medal
                className={`mb-4 flex size-12 md:size-16 items-center justify-center rounded-full border-2 font-display text-lg md:text-2xl ${
                  rank === 1 ? "border-accent bg-accent text-bg" : "border-fg/60 text-fg"
                }`}
              >
                {rank === 3 ? "★" : rank === 1 ? "1st" : "2nd"}
              </span>
              <div
                data-bar
                className={`relative flex w-full flex-col justify-between overflow-hidden rounded-t-md border border-b-0 border-line p-3 md:p-5 transition-colors group-hover:border-accent ${HEIGHTS[rank]} ${
                  rank === 1 ? "bg-gradient-to-b from-accent/25 to-transparent" : "bg-gradient-to-b from-fg/[0.06] to-transparent"
                }`}
              >
                <span className="break-words font-display text-[clamp(0.8rem,3.6vw,1.75rem)] uppercase leading-none tracking-tight transition-colors group-hover:text-accent">
                  {a.project}
                </span>
                <span className="font-mono text-[9px] md:text-[11px] uppercase leading-relaxed tracking-widest text-muted">
                  {a.place}
                  <span className="hidden md:inline">
                    <br />
                    {a.event} · {a.year}
                  </span>
                  <span className="md:hidden"> · {a.year}</span>
                </span>
              </div>
            </Link>
          );
        })}
        <div aria-hidden className="col-span-3 h-px bg-fg/40" />
      </div>

      <ul className="col-span-12 md:col-span-9 md:col-start-4 flex flex-wrap gap-2">
        <li className="mr-2 self-center font-mono text-[11px] uppercase tracking-widest text-muted">Certified ✦</li>
        {certifications.map((c) => (
          <li key={c} data-cert className="rounded-full border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest">
            {c}
          </li>
        ))}
      </ul>
    </section>
  );
}
