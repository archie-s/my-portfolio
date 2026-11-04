"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

const PALETTE = ["#ff5c39", "#f5c518", "#3a86ff", "#2fbf71", "#e5383b", "#f2efe9"];

/**
 * A canvas visitors can paint on with the mouse; strokes slowly fade like drying ink.
 * On touch screens it paints itself (so swiping still scrolls the page).
 * Only animates while on screen.
 */
export default function PaintCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = prefersReducedMotion();
    // Phones get a lighter canvas: fewer pixels to fade every frame.
    const dpr = Math.min(window.devicePixelRatio, finePointer ? 2 : 1.25);
    let width = 0;
    let height = 0;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      width = r.width;
      height = r.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    let last: { x: number; y: number; t: number } | null = null;
    let hue = 0;

    const stroke = (p: { x: number; y: number; t: number }) => {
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

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = canvas.getBoundingClientRect();
      stroke({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() });
    };
    const lift = () => (last = null);
    if (finePointer) {
      canvas.addEventListener("pointermove", onMove);
      canvas.addEventListener("pointerleave", lift);
    }

    // Self-painting brush for touch screens: a slow wandering Lissajous path.
    const autoPaint = (now: number) => {
      const t = now / 1000;
      stroke({
        x: width * (0.5 + 0.38 * Math.sin(t * 0.9) * Math.cos(t * 0.23)),
        y: height * (0.5 + 0.36 * Math.sin(t * 1.3 + 1.2)),
        t: now,
      });
    };

    let raf = 0;
    let frame = 0;
    const loop = (now: number) => {
      if (!finePointer) autoPaint(now);
      if (++frame % 3 === 0) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalAlpha = 0.035;
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.restore();
      }
      raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      last = null;
      if (entry.isIntersecting && !reduced) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", lift);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
