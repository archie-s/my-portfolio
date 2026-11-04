import Magnetic from "@/components/Magnetic";
import Scramble from "@/components/Scramble";
import ResumeCard from "@/components/ResumeCard";
import SectionHeader from "@/components/SectionHeader";
import CopyEmail from "@/components/CopyEmail";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { site } from "@/data/site";

const icons: Record<string, typeof GitHubIcon> = { GitHub: GitHubIcon, LinkedIn: LinkedInIcon };

export default function Contact({ index }: { index?: string }) {
  return (
    <footer id="contact" className="grid-12 gap-y-10 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[clamp(4.5rem,8vw,7rem)]">
      <SectionHeader index={index} label="Contact" aside={<span className="hidden text-muted md:inline">Let&apos;s build something</span>} />

      <div className="col-span-12 flex flex-wrap items-end justify-between gap-6">
        <a
          href={site.mailto}
          data-cursor="Email me"
          className="group block overflow-hidden font-display text-[clamp(3rem,12vw,8rem)] md:text-[8vw] leading-[0.9] uppercase tracking-tighter"
        >
          <span className="relative inline-block transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-full">
            Say hello
            <span className="absolute left-0 top-full text-accent italic">Say hello</span>
          </span>
        </a>
        <Magnetic strength={0.5}>
          <a
            href={site.mailto}
            data-cursor="Email me"
            className="flex size-24 md:size-32 items-center justify-center rounded-full bg-accent text-center font-mono text-[10px] md:text-xs uppercase tracking-widest text-bg transition-transform hover:scale-105"
          >
            Get in
            <br />
            touch ↗
          </a>
        </Magnetic>
      </div>

      <div className="col-span-12 flex flex-wrap items-center gap-4">
        <CopyEmail email={site.email} />
      </div>

      <ResumeCard className="col-span-12 md:col-span-7 lg:col-span-5" />

      <div className="col-span-12 flex flex-col-reverse gap-4 border-t border-line pt-6 font-mono text-xs uppercase tracking-widest sm:flex-row sm:items-center sm:justify-between">
        <span className="text-muted">
          © {site.name} · {site.location} · {site.relocation}
        </span>
        <ul className="flex flex-wrap gap-2 sm:gap-6">
          {site.socials.map((s) => {
            const Icon = icons[s.label];
            return (
              <li key={s.label}>
                <Magnetic>
                  <a href={s.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-accent pointer-coarse:min-h-11">
                    {Icon && <Icon className="size-3.5" />}
                    <Scramble text={s.label} /> ↗
                  </a>
                </Magnetic>
              </li>
            );
          })}
          {site.artPortfolioUrl && (
            <li>
              <Magnetic>
                <a href={site.artPortfolioUrl} target="_blank" rel="noreferrer" className="inline-flex items-center hover:text-accent pointer-coarse:min-h-11">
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
