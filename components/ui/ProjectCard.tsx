import Image from "next/image";
import {
  ArrowUpRight,
  Layers,
  ScanLine,
  Search,
  Sprout,
  CodeXml,
} from "lucide-react";

import type { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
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

  const projectUrl = project.liveUrl || project.githubUrl;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border transition-all duration-300 hover:border-primary/50 hover:shadow-md">
      {/* Project illustration */}
      <div className="relative aspect-[1.75] overflow-hidden">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 640px) 100vw,
                   (max-width: 1024px) 50vw,
                   33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : project.id === "plant-ai" ? (
          <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#e8f5d7] to-[#d4edcf]">
            <ScanLine
              size={145}
              strokeWidth={0.8}
              className="absolute text-green-700/40"
            />

            <Sprout
              size={100}
              strokeWidth={1.3}
              className="text-green-700 transition-transform duration-300 group-hover:scale-110"
            />
          </div>
        ) : (
          <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#dceffa] to-[#bce5f5]">
            <div className="relative flex h-24 w-36 items-center rounded-xl border border-sky-200 bg-white/90 pl-5 shadow-md">
              <CodeXml size={48} strokeWidth={1.5} className="text-sky-600" />

              <Search
                size={88}
                strokeWidth={2}
                className="absolute -right-7 -bottom-4 text-sky-800 transition-transform duration-300 group-hover:scale-110"
              />
            </div>
          </div>
        )}
      </div>

      {/* Project title */}
      <div className="p-5">
        <h3 className="text-2xl font-bold tracking-tight">
          {projectUrl ? (
            <a
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-primary"
            >
              {project.title}

              <ArrowUpRight size={20} strokeWidth={2.5} />
            </a>
          ) : (
            project.title
          )}
        </h3>

        {/* Project description */}
        <p className="mt-1 text-base leading-snug tracking-[-0.015em] lg:text-lg">
          {project.description}
        </p>
      </div>
    </article>
  );
}
