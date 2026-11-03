/** Builds an SVG path for a gear centred on 0,0 (use with fill-rule="evenodd"). */
export function gearPath({ teeth = 12, outer = 50, inner = 41, hole = 13, windows = 6, windowRadius = 6.5, windowOrbit = 27 } = {}) {
  const f = (n: number) => n.toFixed(2);
  const pt = (r: number, a: number) => `${f(Math.cos(a) * r)} ${f(Math.sin(a) * r)}`;
  const step = (Math.PI * 2) / teeth;

  let d = `M ${pt(inner, 0)}`;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    d += ` L ${pt(outer, a + step * 0.12)} L ${pt(outer, a + step * 0.38)} L ${pt(inner, a + step * 0.5)}`;
    d += ` A ${inner} ${inner} 0 0 1 ${pt(inner, a + step)}`;
  }
  d += " Z";

  const circle = (cx: number, cy: number, r: number) =>
    ` M ${f(cx + r)} ${f(cy)} A ${r} ${r} 0 1 0 ${f(cx - r)} ${f(cy)} A ${r} ${r} 0 1 0 ${f(cx + r)} ${f(cy)} Z`;

  d += circle(0, 0, hole);
  for (let i = 0; i < windows; i++) {
    const a = (i / windows) * Math.PI * 2;
    d += circle(Math.cos(a) * windowOrbit, Math.sin(a) * windowOrbit, windowRadius);
  }
  return d;
}

export const GEAR_PATH = gearPath();
