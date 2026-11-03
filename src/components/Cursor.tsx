"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Blend-mode dot that grows over links and shows a label for elements with data-cursor="Label". */
export default function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = root.current!;
    gsap.set(el, { autoAlpha: 1 });
    const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });

    let state = "";
    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      const target = e.target as HTMLElement;
      const labelled = target.closest<HTMLElement>("[data-cursor]");
      const text = labelled?.dataset.cursor ?? "";
      const next = text ? `label:${text}` : target.closest("a, button") ? "link" : "";
      if (next === state) return;
      state = next;
      if (text) label.current!.textContent = text;
      gsap.to(dot.current, { scale: text ? 7 : next === "link" ? 3 : 1, duration: 0.4, ease: "power3" });
      gsap.to(label.current, { autoAlpha: text ? 1 : 0, scale: text ? 1 : 0.5, duration: 0.3 });
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  });

  return (
    <div ref={root} aria-hidden className="pointer-events-none invisible fixed left-0 top-0 z-[100]">
      <div ref={dot} className="absolute -left-1.5 -top-1.5 size-3 rounded-full bg-white mix-blend-difference" />
      <span
        ref={label}
        className="invisible absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-widest text-black"
      >
        View
      </span>
    </div>
  );
}
