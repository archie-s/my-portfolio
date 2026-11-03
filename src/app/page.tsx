import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Impact from "@/components/Impact";
import SelectedWork from "@/components/SelectedWork";
import ProjectIndex from "@/components/ProjectIndex";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Art from "@/components/Art";
import Recognition from "@/components/Recognition";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee
        rows={[
          { items: ["Agentic AI", "Eval systems", "MCP", "Full-stack", "Art"] },
          { items: ["Python", "TypeScript", "React", "FastAPI", "Azure OpenAI", "Docker", "Kubernetes"], reverse: true, outline: true },
        ]}
      />
      <Impact />
      <SelectedWork />
      <ProjectIndex />
      <Experience />
      <About />
      <Art />
      <Recognition />
      <Contact index="08" />
    </>
  );
}
