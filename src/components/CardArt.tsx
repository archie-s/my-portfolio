// Deterministic generative artwork for project cards (seeded so server and client match).

function seeded(str: string) {
  let s = 0;
  for (const c of str) s = (Math.imul(31, s) + c.charCodeAt(0)) | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const n = (v: number) => Number(v.toFixed(1));

export default function CardArt({ seed, variant, className }: { seed: string; variant: number; className?: string }) {
  const rand = seeded(seed);
  const W = 400;
  const H = 300;
  let shapes: React.ReactNode;

  switch (variant % 4) {
    case 0: {
      const cx = n(W * (0.55 + rand() * 0.3));
      const cy = n(H * (0.2 + rand() * 0.4));
      shapes = Array.from({ length: 14 }, (_, i) => (
        <circle key={i} cx={cx} cy={cy} r={n(12 + i * 18 + rand() * 6)} strokeDasharray={i % 3 === 0 ? "2 6" : undefined} />
      ));
      break;
    }
    case 1: {
      const cells: React.ReactNode[] = [];
      for (let x = 0; x < 16; x++)
        for (let y = 0; y < 12; y++) {
          const r = n(Math.max(0.4, 6 * Math.abs(Math.sin(x * 0.45 + y * 0.3 + rand() * 0.6))));
          cells.push(<circle key={`${x}-${y}`} cx={n(14 + x * 25)} cy={n(14 + y * 25)} r={r} className="fill-current stroke-none" />);
        }
      shapes = cells;
      break;
    }
    case 2: {
      const ox = n(W * rand());
      shapes = Array.from({ length: 36 }, (_, i) => {
        const a = (i / 36) * Math.PI;
        return <line key={i} x1={ox} y1={H} x2={n(ox + Math.cos(a) * 600)} y2={n(H - Math.sin(a) * 600)} />;
      });
      break;
    }
    default: {
      const amp = 10 + rand() * 18;
      const freq = 0.015 + rand() * 0.02;
      shapes = Array.from({ length: 16 }, (_, i) => {
        let d = "";
        for (let x = 0; x <= W; x += 10) {
          const y = 20 + i * 18 + Math.sin(x * freq + i * 0.5) * amp * (i / 16);
          d += `${x === 0 ? "M" : "L"}${x} ${n(y)} `;
        }
        return <path key={i} d={d} />;
      });
    }
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden className={className}>
      <g fill="none" stroke="currentColor" strokeWidth={1}>
        {shapes}
      </g>
    </svg>
  );
}
