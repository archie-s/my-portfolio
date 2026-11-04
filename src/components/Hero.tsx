import RevealText from "@/components/RevealText";
import HeroCanvas from "@/components/HeroCanvas";
import HeroHud from "@/components/HeroHud";
import GearBadge from "@/components/GearBadge";
import { site } from "@/data/site";

export default function Hero() {
  const [first, ...rest] = site.name.split(" ");

  return (
    <section className="relative isolate grid-12 min-h-svh content-end overflow-hidden pb-10 pt-32">
      <HeroCanvas className="absolute inset-0 -z-10 size-full" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-bg to-transparent" />

      <HeroHud className="absolute left-[var(--gutter)] top-24 hidden md:grid md:top-28" />
      <GearBadge
        href={site.mailto}
        text="Software engineer ✦ AI engineer ✦ Artist ✦ "
        className="absolute right-[var(--gutter)] top-24 md:top-28"
      />

      <h1 className="col-span-12 font-display text-display leading-[0.85] tracking-tighter uppercase">
        <RevealText onScroll={false}>{first}</RevealText>
        <RevealText onScroll={false} delay={0.1} className="text-accent italic">
          {rest.join(" ") || site.role}
        </RevealText>
      </h1>
      <div className="col-span-12 mt-10 grid grid-cols-subgrid gap-y-6 border-t border-line pt-6">
        <RevealText onScroll={false} delay={0.4} className="col-span-12 md:col-span-6 text-base md:text-xl leading-snug">
          {site.intro}
        </RevealText>
        <p className="col-span-12 md:col-span-3 md:col-start-10 self-end font-mono text-xs uppercase tracking-widest text-muted md:text-right">
          <span className="inline-block animate-bounce">↓</span> Scroll
        </p>
      </div>
    </section>
  );
}
