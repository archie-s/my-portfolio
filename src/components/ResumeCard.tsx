"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { site } from "@/data/site";

/** A mini résumé "sheet" that prints itself in, lifts on hover and downloads the PDF. */
export default function ResumeCard({ className }: { className?: string }) {
  const root = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-line]", {
        scaleX: 0,
        transformOrigin: "0 50%",
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.05,
        scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
      });
      const arrow = gsap.to("[data-arrow]", { y: 6, duration: 0.6, yoyo: true, repeat: -1, ease: "sine.inOut", paused: true });
      const el = root.current!;
      const enter = () => {
        gsap.to("[data-sheet]", { y: -10, rotation: -3, duration: 0.5, ease: "back.out(2)" });
        arrow.play();
      };
      const leave = () => {
        gsap.to("[data-sheet]", { y: 0, rotation: 0, duration: 0.5, ease: "power3.out" });
        arrow.pause(0);
      };
      el.addEventListener("pointerenter", enter);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointerenter", enter);
        el.removeEventListener("pointerleave", leave);
      };
    },
    { scope: root },
  );

  const widths = ["w-1/2", "w-3/4", "w-2/3", "w-5/6", "w-1/3", "w-3/4", "w-2/3", "w-4/5", "w-1/2"];

  return (
    <a
      ref={root}
      href={site.resume.href}
      download={site.resume.fileName}
      data-cursor="Download"
      className={`group flex items-center gap-6 rounded-md border border-line p-4 pr-6 transition-colors hover:border-accent ${className ?? ""}`}
    >
      <div data-sheet className="relative aspect-[3/4] w-20 md:w-24 shrink-0 rounded-sm bg-fg p-2.5 shadow-[6px_6px_0_var(--accent)]">
        <div data-line className="mb-1.5 h-1.5 w-2/3 rounded-full bg-bg" />
        <div data-line className="mb-2.5 h-1 w-1/3 rounded-full bg-accent" />
        {widths.map((w, i) => (
          <div key={i} data-line className={`mb-1 h-[3px] rounded-full bg-bg/30 ${w}`} />
        ))}
        <span className="absolute -bottom-2 -right-2 rounded-sm bg-accent px-1.5 py-0.5 font-mono text-[9px] font-bold text-bg">PDF</span>
      </div>
      <div className="flex-1">
        <p className="font-display text-2xl md:text-3xl uppercase leading-none tracking-tight transition-colors group-hover:text-accent">
          Résumé
        </p>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-muted">{site.resume.meta}</p>
      </div>
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-fg/40 transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
        <span data-arrow className="text-lg">↓</span>
      </span>
    </a>
  );
}
