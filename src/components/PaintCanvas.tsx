"use client";

import { useEffect, useRef } from "react";

const PALETTE = ["#ff5c39", "#f5c518", "#3a86ff", "#2fbf71", "#e5383b", "#f2efe9"];

/** A canvas visitors can paint on with the pointer; strokes slowly fade like drying ink. */
export default function PaintCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio, 2);

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    let last: { x: number; y: number; t: number } | null = null;
    let hue = 0;

    const pos = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() };
    };

    const draw = (e: PointerEvent) => {
      const p = pos(e);
      if (last) {
        const dist = Math.hypot(p.x - last.x, p.y - last.y);
        const speed = dist / Math.max(1, p.t - last.t);
        // Faster strokes get thinner, like a real brush.
        ctx.lineWidth = Math.max(2, 26 - speed * 9);
        ctx.strokeStyle = PALETTE[Math.floor(hue) % PALETTE.length];
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.moveTo(last.x, last.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        hue += dist / 180;
      }
      last = p;
    };
    const lift = () => (last = null);

    canvas.addEventListener("pointermove", draw);
    canvas.addEventListener("pointerleave", lift);
    canvas.addEventListener("pointerup", lift);

    // Fade previous strokes toward the background.
    let raf = 0;
    let frame = 0;
    const fade = () => {
      if (++frame % 3 === 0) {
        ctx.save();
        ctx.globalAlpha = 0.035;
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.restore();
      }
      raf = requestAnimationFrame(fade);
    };
    raf = requestAnimationFrame(fade);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointermove", draw);
      canvas.removeEventListener("pointerleave", lift);
      canvas.removeEventListener("pointerup", lift);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`touch-none ${className ?? ""}`} />;
}
