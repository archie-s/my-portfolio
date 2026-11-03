"use client";

import { useEffect, useRef } from "react";
import { site } from "@/data/site";

/** Heads-up display: live local time + pointer coordinates. */
export default function HeroHud({ className }: { className?: string }) {
  const time = useRef<HTMLSpanElement>(null);
  const coords = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZone: site.timeZone,
    });
    const tick = () => {
      if (time.current) time.current.textContent = fmt.format(new Date());
    };
    tick();
    const id = setInterval(tick, 1000);

    const move = (e: PointerEvent) => {
      if (!coords.current) return;
      const x = (e.clientX / window.innerWidth).toFixed(3);
      const y = (e.clientY / window.innerHeight).toFixed(3);
      coords.current.textContent = `x ${x}  y ${y}`;
    };
    window.addEventListener("pointermove", move);
    return () => {
      clearInterval(id);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <dl className={`grid-cols-[auto_1fr] gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-widest ${className ?? ""}`}>
      <dt className="text-muted">[ sys ]</dt>
      <dd className="flex items-center gap-2">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex size-2 rounded-full bg-accent" />
        </span>
        Building agentic AI @ Microsoft
      </dd>
      <dt className="text-muted">[ loc ]</dt>
      <dd>
        {site.location} — <span ref={time}>--:--:--</span>
      </dd>
      <dt className="text-muted">[ ptr ]</dt>
      <dd className="whitespace-pre" ref={coords}>
        x 0.000  y 0.000
      </dd>
    </dl>
  );
}
