"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP, ease, duration, prefersReducedMotion } from "@/lib/gsap";
import { isIntroDone, onIntroDone } from "@/lib/intro";

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  onScroll?: boolean;
};

/** Masked line-by-line text reveal. */
export default function RevealText({ as: Tag = "div", children, className, delay = 0, onScroll = true }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      let unsubscribe = () => {};
      SplitText.create(ref.current, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: (self) => {
          // Above-the-fold reveals wait for the preloader to finish.
          const waitForIntro = !onScroll && !isIntroDone();
          const tween = gsap.from(self.lines, {
            yPercent: 110,
            duration: duration.slow,
            ease: ease.out,
            stagger: 0.08,
            delay,
            paused: waitForIntro,
            scrollTrigger: onScroll ? { trigger: ref.current, start: "top 85%", once: true } : undefined,
          });
          if (waitForIntro) {
            unsubscribe();
            unsubscribe = onIntroDone(() => tween.play());
          }
          return tween;
        },
      });
      return () => unsubscribe();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
