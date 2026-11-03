"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/** Text that scrambles through glyphs when its parent link/button is hovered. */
export default function Scramble({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current!;
      const host = el.closest("a, button") ?? el;
      if (prefersReducedMotion()) return;

      let last = { x: -1, y: -1 };
      const run = (e: Event) => {
        // Ignore synthetic enters fired when content scrolls under a stationary pointer.
        if (e instanceof PointerEvent) {
          const moved = e.clientX !== last.x || e.clientY !== last.y;
          last = { x: e.clientX, y: e.clientY };
          if (!moved) return;
        }
        gsap.to(el, {
          duration: 0.7,
          overwrite: true,
          scrambleText: { text, chars: "01<>/{}[]#_*", speed: 0.6, revealDelay: 0.1 },
        });
      };
      const track = (e: PointerEvent) => (last = { x: e.clientX, y: e.clientY });

      host.addEventListener("pointerenter", run);
      host.addEventListener("focus", run);
      window.addEventListener("pointermove", track);
      return () => {
        host.removeEventListener("pointerenter", run);
        host.removeEventListener("focus", run);
        window.removeEventListener("pointermove", track);
      };
    },
    { scope: ref },
  );

  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}
