import Image from "next/image";
import { ArrowUpRight, Layers } from "lucide-react";

import type { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const projectUrl = project.liveUrl || project.githubUrl;

  if (project.comingSoon) {
    return (
      <article className="flex min-h-[220px] flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-primary/30 bg-surface">
        <Layers size={56} strokeWidth={1.3} className="text-primary" />

        <h3 className="text-xl font-bold tracking-tight text-primary">
          {project.title}
        </h3>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border transition-all duration-300 hover:border-primary/50 hover:shadow-md">
      {/* Project illustration */}
      <div className="relative aspect-[1.75] overflow-hidden bg-surface">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} project illustration`}
            fill
            sizes="(max-width: 639px) 100vw,
                   (max-width: 1023px) 50vw,
                   33vw"
            className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Layers size={56} strokeWidth={1.3} className="text-primary" />
          </div>
        )}
      </div>

      {/* Project content */}
      <div className="flex flex-1 flex-col p-5">
        {/* Project title */}
        <h3 className="text-2xl leading-tight font-bold tracking-tight">
          {projectUrl ? (
            <a
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-primary"
            >
              {project.title}

              <ArrowUpRight size={20} strokeWidth={2.5} className="shrink-0" />
            </a>
          ) : (
            project.title
          )}
        </h3>

        {/* Project role */}
        {project.role && (
          <p className="mt-2 text-lg leading-tight font-bold tracking-[-0.025em] text-primary-hover">
            {project.role}
          </p>
        )}

        {/* Project description */}
        {project.description && (
          <p className="mt-3 text-base leading-relaxed tracking-[-0.015em] text-secondary">
            {project.description}
          </p>
        )}
      </div>
    </article>
  );
}
