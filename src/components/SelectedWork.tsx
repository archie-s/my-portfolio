"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { featuredProjects as projects } from "@/data/projects";
import CardArt from "@/components/CardArt";

/** Pinned horizontal scroll on desktop; native swipe row on mobile / reduced motion. */
export default function SelectedWork() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const cards = gsap.utils.toArray<HTMLElement>("[data-card]");
        const skew = gsap.quickTo(cards, "skewX", { duration: 0.5, ease: "power3" });
        const distance = () => el.scrollWidth - window.innerWidth;

        gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const i = Math.min(projects.length, Math.floor(self.progress * projects.length) + 1);
              if (counter.current) counter.current.textContent = String(i).padStart(2, "0");
              skew(gsap.utils.clamp(-6, 6, self.getVelocity() / -400));
            },
            onScrubComplete: () => skew(0),
          },
        });

        // Parallax the art inside each card against the horizontal movement.
        gsap.utils.toArray<HTMLElement>("[data-card-art]").forEach((art) => {
          gsap.fromTo(art, { xPercent: -8 }, {
            xPercent: 8,
            ease: "none",
            scrollTrigger: { trigger: section.current, start: "top top", end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: section },
  );

  return (
    <section id="work" ref={section} className="relative flex min-h-svh flex-col justify-center overflow-hidden py-16">
      <div className="grid-12 mb-10">
        <div className="col-span-12 flex justify-between border-t border-line pt-5 font-mono text-xs uppercase tracking-widest">
          <p>
            <span className="text-accent">02</span>
            <span className="text-muted"> / Selected work</span>
          </p>
          <p className="text-muted">
            <span ref={counter} className="text-fg">01</span> / {String(projects.length).padStart(2, "0")}
          </p>
        </div>
      </div>

      <div
        ref={track}
        className="flex gap-6 overflow-x-auto px-[var(--gutter)] md:overflow-visible snap-x snap-mandatory md:snap-none"
      >
        {projects.map((p, i) => (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            prefetch
            data-card
            data-cursor="View"
            className="group relative shrink-0 snap-start w-[80vw] md:w-[45vw]"
          >
            <div
              className="relative aspect-[4/3] overflow-hidden rounded-sm text-black/50"
              style={{ background: `linear-gradient(135deg, ${p.color}, #0b0b0b 120%)` }}
            >
              <div data-card-art className="absolute inset-[-10%]">
                <CardArt
                  seed={p.slug}
                  variant={i}
                  className="size-full transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110 group-hover:rotate-2"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                <span className="font-display text-[10vw] md:text-[5vw] leading-none text-black/80 uppercase">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <ul className="flex flex-wrap justify-end gap-1.5 max-w-[60%]">
                  {p.stack.map((s) => (
                    <li key={s} className="rounded-full border border-black/30 bg-black/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-black/80 backdrop-blur-sm">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-4">
              <h3 className="font-display text-xl md:text-3xl uppercase tracking-tight">{p.title}</h3>
              <span className="font-mono text-xs uppercase tracking-widest text-muted">{p.year ?? "Ongoing"}</span>
            </div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">{p.category}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
