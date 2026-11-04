"use client";

import { useId, useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { GEAR_PATH } from "@/lib/gear";
import { whileVisible } from "@/lib/visibility";
import Magnetic from "@/components/Magnetic";

/** Rotating circular label with a counter-rotating gear; spins faster with scroll velocity. */
export default function GearBadge({ text, href, className }: { text: string; href: string; className?: string }) {
  const root = useRef<HTMLAnchorElement>(null);
  const id = useId().replace(/:/g, "");

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const ring = gsap.to("[data-ring]", { rotation: 360, duration: 18, ease: "none", repeat: -1, transformOrigin: "50% 50%" });
      const gear = gsap.to("[data-badge-gear]", { rotation: -360, duration: 9, ease: "none", repeat: -1, transformOrigin: "50% 50%" });
      // Start deep into the loop so negative timeScale (scrolling up) can play backwards.
      [ring, gear].forEach((t) => t.totalTime(t.duration() * 500));
      const st = ScrollTrigger.create({
        onUpdate: (self) => {
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 400, 6);
          const dir = self.direction;
          gsap.to([ring, gear], { timeScale: boost * dir, duration: 0.2, overwrite: true });
          gsap.to([ring, gear], { timeScale: dir, duration: 1.2, delay: 0.2, ease: "power2.out" });
        },
      });
      const vis = whileVisible(root.current!, [ring, gear]);
      return () => {
        st.kill();
        vis.kill();
      };
    },
    { scope: root },
  );

  return (
    <Magnetic className={className}>
      <a ref={root} href={href} aria-label={text} className="block size-28 md:size-36" data-cursor="Email me">
        <svg viewBox="0 0 100 100" className="size-full overflow-visible" aria-hidden>
          <defs>
            <path id={`ring-${id}`} d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
          </defs>
          <g data-ring>
            <text className="fill-fg font-mono text-[7px] uppercase">
              {/* textLength stretches the label to exactly wrap the circle (2πr ≈ 251). */}
              <textPath href={`#ring-${id}`} textLength={250} lengthAdjust="spacing">
                {text}
              </textPath>
            </text>
          </g>
          <g transform="translate(50 50) scale(0.42)">
            <path data-badge-gear d={GEAR_PATH} fillRule="evenodd" className="fill-accent" />
          </g>
        </svg>
      </a>
    </Magnetic>
  );
}
