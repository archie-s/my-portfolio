"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Row = { items: string[]; reverse?: boolean; outline?: boolean };

/** Infinite marquee rows whose speed, direction and skew follow scroll velocity. */
export default function Marquee({ rows }: { rows: Row[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tracks = gsap.utils.toArray<HTMLElement>("[data-track]");
      const wrap = gsap.utils.wrap(-50, 0);
      const pos = tracks.map(() => 0);
      let boost = 0;
      let dir = 1;
      let visible = false;
      const skew = gsap.quickTo(tracks, "skewX", { duration: 0.4, ease: "power3" });

      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => (visible = self.isActive),
        onRefresh: (self) => (visible = self.isActive),
        onUpdate: (self) => {
          const v = self.getVelocity();
          dir = self.direction;
          boost = Math.min(Math.abs(v) / 120, 18);
          skew(gsap.utils.clamp(-10, 10, v / -250));
        },
      });

      const tick = (_t: number, dt: number) => {
        if (!visible) return;
        boost *= 0.92;
        tracks.forEach((el, i) => {
          const sign = el.dataset.reverse ? -1 : 1;
          pos[i] = wrap(pos[i] - sign * dir * (0.012 + boost * 0.01) * (dt / 16.67));
          gsap.set(el, { xPercent: pos[i] });
        });
      };
      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
        st.kill();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden className="overflow-hidden border-y border-line py-6 select-none">
      {rows.map((row, r) => (
        <div key={r} className="flex whitespace-nowrap">
          <div data-track data-reverse={row.reverse ? "" : undefined} className="flex shrink-0 will-change-transform">
            {[0, 1].map((copy) =>
              row.items.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className={`flex items-center gap-[3vw] pr-[3vw] font-display text-[7vw] md:text-[4vw] uppercase leading-[1.05] tracking-tighter ${
                    row.outline ? "text-transparent [-webkit-text-stroke:1px_var(--fg)]" : ""
                  }`}
                >
                  {item}
                  <span className="text-accent text-[0.5em]">✦</span>
                </span>
              )),
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
