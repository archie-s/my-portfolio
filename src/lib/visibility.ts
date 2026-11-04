"use client";

import { ScrollTrigger } from "@/lib/gsap";

type Pausable = { pause: () => unknown; resume: () => unknown };

/** Pause looping animations while their section is off-screen, to save CPU and battery. */
export function whileVisible(trigger: Element, animations: Pausable[]) {
  return ScrollTrigger.create({
    trigger,
    start: "top bottom",
    end: "bottom top",
    onToggle: (self) => animations.forEach((a) => (self.isActive ? a.resume() : a.pause())),
    onRefresh: (self) => animations.forEach((a) => (self.isActive ? a.resume() : a.pause())),
  });
}
