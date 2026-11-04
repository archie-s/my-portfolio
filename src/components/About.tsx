import SectionHeader from "@/components/SectionHeader";
import Terminal from "@/components/Terminal";
import SkillOrbit from "@/components/SkillOrbit";
import { site } from "@/data/site";

export default function About() {
  return (
    <section id="about" className="grid-12 section-y gap-y-12">
      <SectionHeader index="05" label="About" title="Engineer by trade. Artist at heart." />

      <div className="col-span-12 lg:col-span-5 self-center">
        <Terminal
          lines={[
            { cmd: "whoami", out: [`${site.name} — ${site.tagline}`] },
            { cmd: "cat now.txt", out: ["Platform engineer @ Microsoft"] },
            { cmd: "ls ~/ventures", out: ["crimsonsync/   tagwave/"] },
            { cmd: "echo $LANG", out: [site.languages.join(" · ")] },
          ]}
        />
      </div>

      <SkillOrbit className="col-span-12 lg:col-span-7 mx-auto w-full max-w-[720px]" />
    </section>
  );
}
