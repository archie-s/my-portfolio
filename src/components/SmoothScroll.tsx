"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { isIntroDone, onIntroDone } from "@/lib/intro";
import { setLenis } from "@/lib/scroll";

export default function SmoothScroll() {
  useEffect(() => {
    history.scrollRestoration = "manual";
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    setLenis(lenis);

    let unsubscribe = () => {};
    if (!isIntroDone()) {
      lenis.stop();
      unsubscribe = onIntroDone(() => lenis.start());
    }

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      unsubscribe();
      gsap.ticker.remove(tick);
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  return null;
}
