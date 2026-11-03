import RevealText from "@/components/RevealText";
import PaintCanvas from "@/components/PaintCanvas";
import Magnetic from "@/components/Magnetic";
import SectionHeader from "@/components/SectionHeader";
import { site } from "@/data/site";

export default function Art() {
  const hasLink = Boolean(site.artPortfolioUrl);

  return (
    <section id="art" className="relative isolate overflow-hidden">
      <PaintCanvas className="absolute inset-0 -z-10 size-full" />
      <div className="pointer-events-none grid-12 min-h-[90svh] content-between gap-y-12 section-y">
        <SectionHeader index="06" label="Art" aside={<span className="hidden text-muted md:inline">Move your cursor — paint here ✦</span>} />

        <div className="col-span-12 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <RevealText as="h2" className="font-display text-[12vw] md:text-[7vw] uppercase leading-[0.85] tracking-tighter">
              Also, an
            </RevealText>
            <RevealText as="p" delay={0.1} className="font-display text-[12vw] md:text-[7vw] uppercase italic leading-[0.85] tracking-tighter text-accent">
              artist.
            </RevealText>
          </div>
          <div className="pointer-events-auto shrink-0">
            <Magnetic strength={0.4}>
              {hasLink ? (
                <a
                  href={site.artPortfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex size-36 md:size-44 items-center justify-center rounded-full border border-fg text-center font-mono text-xs uppercase tracking-widest transition-colors hover:border-accent hover:bg-accent hover:text-bg"
                >
                  View art
                  <br />
                  portfolio ↗
                </a>
              ) : (
                <span className="flex size-36 md:size-44 items-center justify-center rounded-full border border-dashed border-muted text-center font-mono text-xs uppercase tracking-widest text-muted">
                  Art portfolio
                  <br />
                  coming soon
                </span>
              )}
            </Magnetic>
          </div>
        </div>

        <div className="col-span-12 grid grid-cols-subgrid items-end gap-y-10">
          <div className="col-span-12 md:col-span-7 space-y-5 text-base md:text-lg leading-snug">
            <p className="font-display text-xl md:text-3xl leading-tight tracking-tight">
              I grew up with a paintbrush in one hand and a curious mind in the other, eager to understand how things
              work.
            </p>
            <p className="text-fg/70">
              Like painting, software is endless experimentation and refinement. Every line of code adds to a larger
              masterpiece.
            </p>
          </div>

          <ul className="col-span-12 md:col-span-4 md:col-start-9 space-y-px self-end border border-line bg-line">
            {[
              { k: "Art × code", v: "Step-to-Canvas: steps → paintings" },
              { k: "Talk", v: "“Beyond the Code” · 40 attendees" },
              { k: "Community", v: "Art therapy for kids · Kitale" },
            ].map((item) => (
              <li key={item.k} className="bg-bg/80 p-4 backdrop-blur-sm">
                <p className="font-mono text-[11px] uppercase tracking-widest text-accent">{item.k}</p>
                <p className="mt-1 text-sm leading-snug text-fg/80">{item.v}</p>
              </li>
            ))}
          </ul>

        </div>
      </div>
    </section>
  );
}
