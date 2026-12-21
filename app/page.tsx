import Hero from "@/components/sections/Hero";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import TechnicalToolkit from "@/components/sections/TechnicalToolkit";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <Experience />
      <Projects />
      <TechnicalToolkit />
    </main>
  );
}
