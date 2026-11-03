"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, ease, prefersReducedMotion } from "@/lib/gsap";
import { isIntroDone } from "@/lib/intro";

/** Enter transition for client-side navigations (the first load is handled by <Preloader />). */
export default function Template({ children }: { children: React.ReactNode }) {
  const curtain = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    window.scrollTo(0, 0);
    if (!isIntroDone() || prefersReducedMotion()) {
      gsap.set(curtain.current, { autoAlpha: 0 });
      return;
    }
    gsap
      .timeline()
      .to(curtain.current, { yPercent: -100, duration: 1, ease: ease.inOut })
      .from(
        content.current,
        {
          y: 80,
          duration: 1.2,
          ease: ease.out,
          // A lingering transform breaks position:fixed for ScrollTrigger pins inside.
          clearProps: "transform",
          onComplete: () => ScrollTrigger.refresh(),
        },
        "<0.3",
      );
  });

  return (
    <>
      <div ref={curtain} aria-hidden className="fixed inset-0 z-[80] bg-accent" />
      <div ref={content}>{children}</div>
    </>
  );
}
