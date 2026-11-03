"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

export type TermLine = { cmd: string; out: string[] };

/** Fake terminal that types its commands when scrolled into view. */
export default function Terminal({ lines, className }: { lines: TermLine[]; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const cmds = gsap.utils.toArray<HTMLElement>("[data-cmd]");
      const outs = gsap.utils.toArray<HTMLElement>("[data-out]");
      // Read from props, not the DOM: effects can re-run after the text was cleared.
      const full = lines.map((l) => l.cmd);
      cmds.forEach((el) => (el.textContent = ""));
      gsap.set(outs, { autoAlpha: 0 });

      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
      cmds.forEach((el, i) => {
        const state = { n: 0 };
        tl.to(state, {
          n: full[i].length,
          duration: full[i].length * 0.045,
          ease: "none",
          onUpdate: () => (el.textContent = full[i].slice(0, Math.round(state.n))),
        })
          .to(outs.filter((o) => o.dataset.out === String(i)), { autoAlpha: 1, duration: 0.01, stagger: 0.08 }, "+=0.25")
          .to({}, { duration: 0.35 });
      });
      return () => cmds.forEach((el, i) => (el.textContent = full[i]));
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`overflow-hidden rounded-md border border-line bg-[#0f0f0e] font-mono text-xs md:text-sm ${className ?? ""}`}>
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-muted">~/portfolio — zsh</span>
      </div>
      <div className="space-y-1 p-5 leading-relaxed">
        {lines.map((l, i) => (
          <div key={i}>
            <p>
              <span className="text-accent">❯</span> <span data-cmd>{l.cmd}</span>
            </p>
            {l.out.map((o, j) => (
              <p key={j} data-out={i} className="whitespace-pre-wrap text-muted">
                {o}
              </p>
            ))}
          </div>
        ))}
        <p>
          <span className="text-accent">❯</span> <span className="inline-block h-[1.1em] w-[0.6em] translate-y-[0.2em] animate-pulse bg-fg" />
        </p>
      </div>
    </div>
  );
}
