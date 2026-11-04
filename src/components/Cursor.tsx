"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Custom pointer: a precise dot plus a hollow ring.
 * Over anything clickable the ring opens up around the target (so it stays visible),
 * and elements with data-cursor="Label" show a small tag beside the pointer.
 */
export default function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    document.documentElement.classList.add("has-custom-cursor");
    const el = root.current!;

    const dx = gsap.quickTo(dot.current, "x", { duration: 0.08, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.08, ease: "power3" });
    const rx = gsap.quickTo([ring.current, tag.current], "x", { duration: 0.35, ease: "power3" });
    const ry = gsap.quickTo([ring.current, tag.current], "y", { duration: 0.35, ease: "power3" });

    let state = "";
    let shown = false;
    let last = { x: -1, y: -1 };

    const update = (target: HTMLElement | null) => {
      if (!target) return;
      const labelled = target.closest<HTMLElement>("[data-cursor]");
      const text = labelled?.dataset.cursor ?? "";
      const interactive = !!target.closest("a, button, [role=button], label, summary");
      const next = text ? `label:${text}` : interactive ? "link" : "";
      if (next === state) return;
      state = next;

      if (text) tag.current!.textContent = text;
      const active = next !== "";
      gsap.to(ring.current, { scale: active ? 1.6 : 1, opacity: active ? 1 : 0.5, duration: 0.4, ease: "power3" });
      gsap.to(dot.current, { scale: active ? 0.6 : 1, duration: 0.3 });
      gsap.to(tag.current, { autoAlpha: text ? 1 : 0, scale: text ? 1 : 0.6, duration: 0.25 });
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!shown) {
        shown = true;
        gsap.to(el, { autoAlpha: 1, duration: 0.3 });
      }
      last = { x: e.clientX, y: e.clientY };
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      update(e.target as HTMLElement);
    };

    // Content moves under a still pointer while scrolling; re-check what's beneath it.
    const onScroll = () => shown && update(document.elementFromPoint(last.x, last.y) as HTMLElement | null);

    const down = () => gsap.to(ring.current, { scale: state ? 1.1 : 0.7, duration: 0.15, ease: "power2.out" });
    const up = () => gsap.to(ring.current, { scale: state ? 1.6 : 1, duration: 0.4, ease: "back.out(3)" });
    const leave = () => {
      shown = false;
      gsap.to(el, { autoAlpha: 0, duration: 0.2 });
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  });

  return (
    <div ref={root} aria-hidden className="pointer-events-none invisible fixed inset-0 z-[100]">
      <div
        ref={ring}
        className="absolute left-0 top-0 -ml-5 -mt-5 size-10 rounded-full border border-white opacity-50 mix-blend-difference"
      />
      <div ref={dot} className="absolute left-0 top-0 -ml-1 -mt-1 size-2 rounded-full bg-white mix-blend-difference" />
      <span
        ref={tag}
        className="invisible absolute left-0 top-0 ml-7 mt-5 whitespace-nowrap rounded-full bg-accent px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-bg"
      >
        View
      </span>
    </div>
  );
}
