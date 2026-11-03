import Magnetic from "@/components/Magnetic";
import Scramble from "@/components/Scramble";
import ResumeCard from "@/components/ResumeCard";
import SectionHeader from "@/components/SectionHeader";
import { site } from "@/data/site";

export default function Contact({ index }: { index?: string }) {
  return (
    <footer id="contact" className="grid-12 gap-y-10 pb-8 pt-[clamp(4.5rem,8vw,7rem)]">
      <SectionHeader index={index} label="Contact" aside={<span className="hidden text-muted md:inline">Let&apos;s build something</span>} />
      <div className="col-span-12 flex items-end justify-between gap-6">
        <a
          href={`mailto:${site.email}`}
          className="group block overflow-hidden font-display text-[12vw] md:text-[8vw] leading-[0.9] uppercase tracking-tighter"
        >
          <span className="relative inline-block transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-full">
            Say hello
            <span className="absolute left-0 top-full text-accent italic">Say hello</span>
          </span>
        </a>
        <Magnetic strength={0.5}>
          <a
            href={`mailto:${site.email}`}
            className="flex size-24 md:size-32 items-center justify-center rounded-full bg-accent text-center font-mono text-[10px] md:text-xs uppercase tracking-widest text-bg transition-transform hover:scale-105"
          >
            Get in
            <br />
            touch ↗
          </a>
        </Magnetic>
      </div>
      <ResumeCard className="col-span-12 md:col-span-6 lg:col-span-5" />
      <div className="col-span-12 flex flex-wrap justify-between gap-4 border-t border-line pt-6 font-mono text-xs uppercase tracking-widest">
        <span className="text-muted">© {site.name} · {site.location} · {site.relocation}</span>
        <ul className="flex gap-6">
          {site.socials.map((s) => (
            <li key={s.label}>
              <Magnetic>
                <a href={s.href} target="_blank" rel="noreferrer" className="inline-block hover:text-accent">
                  <Scramble text={s.label} /> ↗
                </a>
              </Magnetic>
            </li>
          ))}
          {site.artPortfolioUrl && (
            <li>
              <Magnetic>
                <a href={site.artPortfolioUrl} target="_blank" rel="noreferrer" className="inline-block hover:text-accent">
                  <Scramble text="Art" /> ↗
                </a>
              </Magnetic>
            </li>
          )}
        </ul>
      </div>
    </footer>
  );
}
