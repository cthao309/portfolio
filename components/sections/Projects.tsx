import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";

import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects">
      <Container>
        <div className="border-b border-border py-10 lg:py-12">
          <SectionHeading number="02" title="Selected projects" />

          {/* Section introduction */}
          <p className="mb-8 max-w-4xl text-base leading-relaxed tracking-[-0.015em] text-secondary md:text-lg lg:text-xl">
            A selection of individual and collaborative projects showcasing my
            experience in full-stack development, AI integration, information
            retrieval, and building applications that address real-world
            challenges.
          </p>

          {/* Project cards */}
          <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
