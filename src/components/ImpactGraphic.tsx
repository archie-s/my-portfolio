"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { whileVisible } from "@/lib/visibility";

type Kind = "mentor" | "venture" | "art";

const MENTOR_STEPS = ["rough idea", "find the gaps", "sharper idea"];

/** Poster-style typographic panels: type, colour fields and motion — no illustration. */
export default function ImpactGraphic({ kind }: { kind: Kind }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const st = { trigger: root.current, start: "top 85%", once: true };
      const loops: (gsap.core.Tween | gsap.core.Timeline)[] = [];

      if (kind === "mentor") {
        // "?" flips into "!" while the caption walks through the process.
        const caption = root.current!.querySelector("[data-caption]")!;
        gsap.set("[data-bang]", { yPercent: 100, autoAlpha: 0 });
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.8, paused: true });
        tl.to(caption, { duration: 0.6, scrambleText: { text: MENTOR_STEPS[1], chars: "01?!<>/" } }, 1.2)
          .to("[data-q]", { yPercent: -100, autoAlpha: 0, duration: 0.7, ease: "power4.inOut" }, 2.4)
          .to("[data-bang]", { yPercent: 0, autoAlpha: 1, duration: 0.7, ease: "power4.inOut" }, 2.4)
          .to(caption, { duration: 0.6, scrambleText: { text: MENTOR_STEPS[2], chars: "01?!<>/" } }, 2.5)
          .to("[data-bang]", { yPercent: 100, autoAlpha: 0, duration: 0.7, ease: "power4.inOut" }, 5)
          .set("[data-q]", { yPercent: 100 }, 5)
          .to("[data-q]", { yPercent: 0, autoAlpha: 1, duration: 0.7, ease: "power4.inOut" }, 5)
          .to(caption, { duration: 0.6, scrambleText: { text: MENTOR_STEPS[0], chars: "01?!<>/" } }, 5.1);
        gsap.from("[data-q]", { yPercent: 100, duration: 1, ease: "expo.out", scrollTrigger: st });
        loops.push(tl);
      }

      if (kind === "venture") {
        // Two brand tapes crossing, running in opposite directions.
        gsap.utils.toArray<HTMLElement>("[data-tape]").forEach((track, i) => {
          loops.push(gsap.fromTo(track, { xPercent: i ? -50 : 0 }, { xPercent: i ? 0 : -50, duration: 14, ease: "none", repeat: -1 }));
        });
        gsap.from("[data-band]", { scaleX: 0, transformOrigin: (i: number) => (i ? "100% 50%" : "0% 50%"), duration: 1.2, ease: "expo.out", stagger: 0.15, scrollTrigger: st });
      }

      if (kind === "art") {
        // A sun of paint drifts behind the words; a clipped dark copy of the type knocks out where they overlap.
        const el = root.current!;
        gsap.fromTo(el, { "--s": 0 }, { "--s": 1, duration: 1.4, ease: "expo.out", scrollTrigger: st });
        loops.push(gsap.fromTo(el, { "--sx": "34%" }, { "--sx": "66%", duration: 5, ease: "sine.inOut", yoyo: true, repeat: -1 }));
        gsap.from("[data-word]", { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: { each: 0.12, grid: [2, 2], axis: "y" }, scrollTrigger: st });
      }

      const vis = whileVisible(root.current!, loops);
      return () => vis.kill();
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden
      className="@container relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#151514]"
      style={{ "--sx": "50%", "--s": 1 } as React.CSSProperties}
    >
      {kind === "mentor" && (
        <>
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden font-display leading-none" style={{ fontSize: "62cqw" }}>
            <span data-q className="absolute text-fg">?</span>
            <span data-bang className="absolute text-accent">!</span>
          </div>
          <p className="absolute bottom-4 left-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted">
            <span className="inline-block size-1.5 rounded-full bg-accent" />
            <span data-caption>{MENTOR_STEPS[0]}</span>
          </p>
        </>
      )}

      {kind === "venture" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-[6cqw]">
          {[
            { word: "CrimsonSync", cls: "bg-accent text-bg", rot: "-7deg" },
            { word: "TagWave", cls: "bg-fg text-bg", rot: "5deg" },
          ].map((band) => (
            <div key={band.word} data-band className={`w-[130%] overflow-hidden py-[1.6cqw] ${band.cls}`} style={{ rotate: band.rot }}>
              <div data-tape className="flex w-max whitespace-nowrap font-display uppercase leading-none tracking-tight" style={{ fontSize: "9cqw" }}>
                {Array.from({ length: 8 }, (_, i) => (
                  <span key={i} className="px-[2cqw]">
                    {band.word} <span className="opacity-50">✦</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {kind === "art" && (
        <>
          <span
            className="absolute top-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
            style={{ left: "var(--sx)", width: "calc(52cqw * var(--s))" }}
          />
          {["text-fg", "text-bg"].map((tone, layer) => (
            <div
              key={tone}
              className={`absolute inset-0 flex flex-col justify-center px-[6cqw] font-display uppercase leading-[0.82] tracking-tighter ${tone}`}
              style={{ fontSize: "24cqw", clipPath: layer ? "circle(calc(26cqw * var(--s)) at var(--sx) 50%)" : undefined }}
            >
              <span className="overflow-hidden">
                <span data-word className="block">Art</span>
              </span>
              <span className="self-end overflow-hidden">
                <span data-word className="block italic">Tech</span>
              </span>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
