"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { projects } from "@/data/projects";
import SectionHeader from "@/components/SectionHeader";
import Scramble from "@/components/Scramble";
import CardArt from "@/components/CardArt";
import { site } from "@/data/site";

/** Project list with a floating preview that follows the cursor (only on real pointer movement). */
export default function ProjectIndex() {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const activeRef = useRef<number | null>(null);
  const last = useRef({ x: -1, y: -1 });
  const move = useRef<{ x: (v: number) => void; y: (v: number) => void } | null>(null);

  useGSAP(
    () => {
      gsap.set(preview.current, { xPercent: -50, yPercent: -50, scale: 0, autoAlpha: 0 });
      move.current = {
        x: gsap.quickTo(preview.current, "x", { duration: 0.6, ease: "power3" }),
        y: gsap.quickTo(preview.current, "y", { duration: 0.6, ease: "power3" }),
      };
    },
    { scope: root },
  );

  const show = (i: number | null) => {
    if (activeRef.current === i) return;
    activeRef.current = i;
    setActive(i);
    gsap.to(preview.current, {
      scale: i === null ? 0 : 1,
      autoAlpha: i === null ? 0 : 1,
      rotation: i === null ? -8 : 0,
      duration: 0.5,
      ease: "expo.out",
    });
  };

  // Hide while scrolling so rows passing under a stationary cursor don't pop the preview open.
  useEffect(() => {
    const hide = () => {
      if (activeRef.current === null) return;
      activeRef.current = null;
      setActive(null);
      gsap.to(preview.current, { scale: 0, autoAlpha: 0, duration: 0.3, ease: "power3.out" });
    };
    window.addEventListener("scroll", hide, { passive: true });
    return () => window.removeEventListener("scroll", hide);
  }, []);

  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const moved = e.clientX !== last.current.x || e.clientY !== last.current.y;
    last.current = { x: e.clientX, y: e.clientY };
    if (!moved) return;
    move.current?.x(e.clientX);
    move.current?.y(e.clientY);
    const row = (e.target as HTMLElement).closest<HTMLElement>("[data-index]");
    show(row ? Number(row.dataset.index) : null);
  };

  return (
    <section ref={root} className="relative section-y" onPointerMove={onPointerMove} onPointerLeave={() => show(null)}>
      <div className="grid-12 mb-12">
        <SectionHeader
          index="03"
          label="Index"
          title="All projects"
          aside={
            <a href={site.github} target="_blank" rel="noreferrer" className="inline-flex items-center text-fg transition-colors hover:text-accent pointer-coarse:-my-3 pointer-coarse:min-h-11">
              <Scramble text="GitHub" /> ↗
            </a>
          }
        />
      </div>

      <ul className="border-t border-line">
        {projects.map((p, i) => {
          const dimmed = active !== null && active !== i;
          return (
            <li key={p.slug} className="border-b border-line">
              <Link
                href={`/work/${p.slug}`}
                prefetch
                data-index={i}
                data-cursor="Open"
                onFocus={() => show(i)}
                onBlur={() => show(null)}
                className={`grid-12 items-baseline py-6 transition-[opacity,padding] duration-500 ${dimmed ? "opacity-30" : ""} ${
                  active === i ? "md:pl-[calc(var(--gutter)+1rem)]" : ""
                }`}
              >
                <span className="col-span-2 md:col-span-1 font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="col-span-10 md:col-span-5 flex items-baseline gap-3">
                  <Scramble text={p.title} className="font-display text-2xl md:text-4xl uppercase tracking-tight" />
                  {p.links.repo && (
                    <span title="Code on GitHub" className="font-mono text-[10px] uppercase tracking-widest text-accent">
                      {"</>"}
                    </span>
                  )}
                </span>
                <span className="hidden md:block md:col-span-3 font-mono text-xs uppercase tracking-widest text-muted">{p.category}</span>
                <span className="hidden md:block md:col-span-2 font-mono text-xs uppercase tracking-widest text-muted">{p.stack.slice(0, 2).join(" / ")}</span>
                <span className="hidden md:block md:col-span-1 text-right font-mono text-xs text-muted">{p.year ?? "Ongoing"}</span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div
        ref={preview}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-40 hidden aspect-[4/3] w-[26vw] overflow-hidden rounded-sm md:block"
      >
        {projects.map((p, i) => (
          <div
            key={p.slug}
            className="absolute inset-0 text-black/50 transition-opacity duration-300"
            style={{ background: `linear-gradient(135deg, ${p.color}, #0b0b0b 130%)`, opacity: active === i ? 1 : 0 }}
          >
            <CardArt seed={p.slug} variant={i} className="absolute inset-0 size-full" />
            <p className="absolute inset-x-0 bottom-0 p-5 font-mono text-[11px] uppercase leading-relaxed tracking-widest text-black">
              {p.summary}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
