"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { whileVisible } from "@/lib/visibility";
import { GEAR_PATH } from "@/lib/gear";
import { site } from "@/data/site";

const RADII = [19, 30, 41, 50]; // % of the container, innermost first

type Placed = { item: string; ring: number; x: number; y: number };

// Approximate label box (in % of the container) for the smallest breakpoint, where space is tightest.
const box = (label: string) => ({ w: label.length * 2.1 + 6, h: 7 });

/** Spread each ring's labels evenly, rotating the ring to the offset that overlaps least with inner rings. */
function layout(): Placed[] {
  const placed: Placed[] = [];
  // How far a label would spill past the orbit's square (so it can't poke off-screen).
  const spill = (c: Placed) => {
    const { w, h } = box(c.item);
    return (
      Math.max(0, w / 2 - c.x) + Math.max(0, c.x + w / 2 - 100) + Math.max(0, h / 2 - c.y) + Math.max(0, c.y + h / 2 - 100)
    ) * 40;
  };
  const overlap = (a: Placed, b: Placed) => {
    const A = box(a.item);
    const B = box(b.item);
    const dx = Math.max(0, (A.w + B.w) / 2 - Math.abs(a.x - b.x));
    const dy = Math.max(0, (A.h + B.h) / 2 - Math.abs(a.y - b.y));
    return dx * dy;
  };

  site.skillRings.forEach((ring, r) => {
    let best: Placed[] = [];
    let bestScore = Infinity;
    for (let k = 0; k < 48; k++) {
      const offset = (k / 48) * Math.PI * 2;
      const candidate = ring.items.map((item, j) => {
        const a = offset + (j / ring.items.length) * Math.PI * 2;
        return { item, ring: r, x: 50 + Math.cos(a) * RADII[r], y: 50 + Math.sin(a) * RADII[r] };
      });
      let score = 0;
      for (const c of candidate) {
        score += spill(c);
        for (const p of placed) score += overlap(c, p);
        // Keep labels clear of the central gear.
        score += overlap(c, { item: "xxxxxxx", ring: -1, x: 50, y: 50 }) * 2;
      }
      if (score < bestScore) {
        bestScore = score;
        best = candidate;
      }
    }
    placed.push(...best);
  });

  // Global relaxation: slide each label along its own ring to clear remaining collisions.
  const others = (c: Placed) => placed.filter((o) => o !== c);
  const cost = (c: Placed) => spill(c) + others(c).reduce((sum, o) => sum + overlap(c, o), 0);
  for (let pass = 0; pass < 6; pass++) {
    for (const c of placed) {
      const base = Math.atan2(c.y - 50, c.x - 50);
      const R = RADII[c.ring];
      let bestA = base;
      let least = cost(c);
      for (let d = -0.6; d <= 0.6; d += 0.03) {
        const t = { ...c, x: 50 + Math.cos(base + d) * R, y: 50 + Math.sin(base + d) * R };
        const sc = cost(t);
        if (sc < least - 0.01) {
          least = sc;
          bestA = base + d;
        }
      }
      c.x = 50 + Math.cos(bestA) * R;
      c.y = 50 + Math.sin(bestA) * R;
    }
  }
  return placed;
}

const PLACED = layout();
const r2 = (n: number) => Number(n.toFixed(2));

/** Skills mapped onto orbits around a spinning gear, with satellites circling each ring. */
export default function SkillOrbit({ className }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const loops: gsap.core.Tween[] = [];
      loops.push(gsap.to("[data-core]", { rotation: 360, duration: 12, ease: "none", repeat: -1, transformOrigin: "50% 50%" }));
      gsap.utils.toArray<HTMLElement>("[data-sat]").forEach((el, i) => {
        loops.push(gsap.to(el, { rotation: i % 2 ? -360 : 360, duration: 14 + i * 7, ease: "none", repeat: -1 }));
      });
      gsap.utils.toArray<HTMLElement>("[data-orbit-line]").forEach((el, i) => {
        loops.push(gsap.to(el, { rotation: i % 2 ? -360 : 360, duration: 60 + i * 20, ease: "none", repeat: -1 }));
      });
      gsap.utils.toArray<HTMLElement>("[data-label]").forEach((el) => {
        loops.push(gsap.to(el, { y: gsap.utils.random(-2, 2), duration: gsap.utils.random(1.6, 2.8), yoyo: true, repeat: -1, ease: "sine.inOut" }));
      });
      whileVisible(root.current!, loops);
      gsap.from("[data-label]", {
        scale: 0,
        autoAlpha: 0,
        duration: 0.6,
        ease: "back.out(2)",
        stagger: { each: 0.03, from: "center" },
        scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
      });
    },
    { scope: root },
  );

  return (
    <div className={className}>
      <div ref={root} className="relative mx-auto aspect-square w-[82%] select-none md:w-[92%]" aria-label="Skills">
        {RADII.map((r) => (
          <div key={r} aria-hidden className="absolute inset-0">
            <div
              data-orbit-line
              className="absolute left-1/2 top-1/2 rounded-full border border-dashed border-line"
              style={{ width: `${r * 2}%`, height: `${r * 2}%`, translate: "-50% -50%" }}
            />
            <div data-sat className="absolute inset-0">
              <span
                className="absolute size-2 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]"
                style={{ left: `${50 + r}%`, top: "50%", translate: "-50% -50%" }}
              />
            </div>
          </div>
        ))}

        <div className="absolute left-1/2 top-1/2 flex size-[22%] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
          <svg data-core viewBox="-52 -52 104 104" className="absolute size-[70%] text-accent" aria-hidden>
            <path d={GEAR_PATH} fillRule="evenodd" fill="currentColor" />
          </svg>
        </div>

        <ul>
          {PLACED.map((p) => (
            <li key={p.item} className="absolute size-0" style={{ left: `${r2(p.x)}%`, top: `${r2(p.y)}%` }}>
              <span
                data-label
                className={`absolute left-0 top-0 block w-max -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[8px] sm:text-[9px] md:text-[11px] uppercase tracking-widest transition-colors hover:border-accent hover:bg-accent hover:text-bg ${
                  p.ring === 2 ? "border-accent/60 bg-[#1d1210] text-fg" : "border-line bg-bg text-fg/85"
                }`}
              >
                {p.item}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <ul className="mt-10 flex flex-wrap justify-center gap-x-5 gap-y-1 font-mono text-[10px] uppercase tracking-widest text-muted">
        {site.skillRings.map((r, i) => (
          <li key={r.title} className="flex items-center gap-2">
            <span className={`inline-block size-2 rounded-full ${i === 2 ? "bg-accent" : "border border-current"}`} />
            {r.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
