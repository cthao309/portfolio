import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "plant-ai",
    title: "Plant and Herb AI",
    role: "Full-Stack Developer",
    description:
      "Built an app that identifies plants from photos, ranks scientific evidence from PubMed, and checks AI-generated summaries against the sources.",
    image: "/images/projects/plant-ai.png",
    liveUrl: "https://plant-ai-delta.vercel.app/",
    githubUrl: "https://github.com/cthao309/plant-ai",
  },
  {
    id: "jolt",
    title: "JOLT",
    role: "Software Engineer",
    description:
      "Helped develop an offline search engine so students without internet access could search PDFs, Word documents, videos, and a Stack Overflow archive.",
    image: "/images/projects/jolt.png",
  },
  {
    id: "goso",
    title: "GOSO",
    role: "Web Developer",
    description:
      "Helped build Getting Out & Staying Out, a searchable guide to housing, mental health services, and community support for people returning to San Francisco after incarceration.",
    image: "/images/projects/goso.png",
    liveUrl: "https://sf-goso.vercel.app/",
  },
];
