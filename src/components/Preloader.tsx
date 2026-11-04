"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, ease, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";
import { completeIntro } from "@/lib/intro";
import { GEAR_PATH } from "@/lib/gear";
import { site } from "@/data/site";

const WORD = "Welcome";

function GearHalf({ side }: { side: "l" | "r" }) {
  return (
    <div
      data-half={side}
      className="absolute inset-0"
      style={{ clipPath: side === "l" ? "inset(-10% 50% -10% -10%)" : "inset(-10% -10% -10% 50%)" }}
    >
      <svg data-gear viewBox="-52 -52 104 104" className="size-full">
        <path d={GEAR_PATH} fillRule="evenodd" fill="currentColor" />
      </svg>
    </div>
  );
}

/** First-load intro: spinning gear → splits open around "Welcome" → panel lifts to reveal the site. */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      const html = document.documentElement;
      html.classList.add("is-loading");
      let cancelled = false;

      const q = gsap.utils.selector(root);
      const countEl = q("[data-count]")[0] as HTMLElement;
      const letters = q("[data-letter]");
      const counter = { v: 0 };
      const render = () => (countEl.textContent = String(Math.round(counter.v)).padStart(3, "0"));

      const finish = () => {
        html.classList.remove("is-loading");
        ScrollTrigger.refresh();
        setGone(true);
      };

      if (prefersReducedMotion()) {
        gsap
          .timeline({ onComplete: finish })
          .set(q("[data-gears]"), { autoAlpha: 0 })
          .set(letters, { yPercent: 0 })
          .to(root.current, { autoAlpha: 0, duration: 0.4, delay: 0.8 })
          .call(completeIntro, [], "<");
        return () => html.classList.remove("is-loading");
      }

      const spin = gsap.to(q("[data-gear]"), { rotation: 360, duration: 3, ease: "none", repeat: -1, transformOrigin: "50% 50%" });

      // Returning visitors (same tab session) get a quick wipe instead of the full intro.
      const seen = sessionStorage.getItem("intro-seen") === "1";
      sessionStorage.setItem("intro-seen", "1");
      if (seen) {
        gsap
          .timeline({ onComplete: finish, delay: 0.15 })
          .to(q("[data-meta]"), { autoAlpha: 0, duration: 0.2 })
          .to(q("[data-half]"), { scale: 0.4, autoAlpha: 0, duration: 0.35, ease: "power3.in" }, 0)
          .to(root.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.7, ease: ease.inOut }, 0.15)
          .call(completeIntro, [], 0.35);
        return () => html.classList.remove("is-loading");
      }

      const fill = gsap.to(counter, { v: 90, duration: 0.6, ease: "power2.out", onUpdate: render });
      // Never hold visitors hostage to a slow font download.
      const fontsOrTimeout = Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]);

      let main: gsap.core.Timeline | null = null;
      let skip = false;
      const onSkip = () => {
        skip = true;
        main?.timeScale(4);
      };
      window.addEventListener("pointerdown", onSkip, { once: true });
      window.addEventListener("keydown", onSkip, { once: true });

      Promise.all([fontsOrTimeout, fill.then()]).then(() => {
        if (cancelled) return;
        const word = q("[data-word]")[0] as HTMLElement;
        const offset = word.offsetWidth / 2 + 12;

        main = gsap
          .timeline({ onComplete: finish })
          .to(counter, { v: 100, duration: 0.25, ease: "power1.in", onUpdate: render })
          .to(spin, { timeScale: 5, duration: 0.4, ease: "power2.in" }, "<")
          .addLabel("split")
          .to(q("[data-half=l]"), { x: -offset, duration: 0.9, ease: ease.inOut }, "split")
          .to(q("[data-half=r]"), { x: offset, duration: 0.9, ease: ease.inOut }, "split")
          .to(spin, { timeScale: 0.6, duration: 0.9, ease: "power2.out" }, "split")
          .fromTo(
            letters,
            { y: 0, yPercent: 110 },
            { yPercent: 0, duration: 0.8, ease: ease.out, stagger: { each: 0.04, from: "center" } },
            "split+=0.25",
          )
          .to(q("[data-meta]"), { autoAlpha: 0, duration: 0.3 }, "split")
          .addLabel("exit", "+=0.15")
          .to(letters, { yPercent: -110, duration: 0.5, ease: "power3.in", stagger: { each: 0.025, from: "center" } }, "exit")
          .to(q("[data-half]"), { scale: 0.4, autoAlpha: 0, duration: 0.5, ease: "power3.in" }, "exit")
          .to(root.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.9, ease: ease.inOut }, "exit+=0.35")
          .call(completeIntro, [], "exit+=0.6");
        if (skip) main.timeScale(4);
      });

      return () => {
        cancelled = true;
        window.removeEventListener("pointerdown", onSkip);
        window.removeEventListener("keydown", onSkip);
        html.classList.remove("is-loading");
      };
    },
    { scope: root },
  );

  if (gone) return null;

  return (
    <div
      ref={root}
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[150] flex items-center justify-center overflow-hidden bg-accent text-bg"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div data-gears aria-hidden className="relative size-[clamp(96px,14vw,180px)]">
        <GearHalf side="l" />
        <GearHalf side="r" />
      </div>

      <div
        data-word
        aria-hidden
        className="absolute flex font-display text-[clamp(2.5rem,8vw,7rem)] font-medium uppercase leading-none tracking-tighter"
      >
        {WORD.split("").map((ch, i) => (
          <span key={i} className="overflow-hidden pb-[0.08em]">
            <span data-letter className="inline-block" style={{ transform: "translateY(110%)" }}>
              {ch}
            </span>
          </span>
        ))}
      </div>

      <div data-meta className="absolute inset-x-0 bottom-0 flex justify-between p-[var(--gutter)] font-mono text-xs uppercase tracking-widest">
        <span>
          Loading <span data-count>000</span>%
        </span>
        <span className="hidden sm:inline">{"// booting "}{site.name.toLowerCase().replace(/\s+/g, "-")}.dev</span>
      </div>
    </div>
  );
}
