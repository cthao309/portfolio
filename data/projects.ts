import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "plant-ai",
    title: "Plant AI",
    description: "Plant identification with research-backed insights.",
    image: "/images/projects/plant-ai.png",
    liveUrl: "https://plant-ai-delta.vercel.app/",
    githubUrl: "https://github.com/cthao309/plant-ai",
  },
  {
    id: "jolt",
    title: "JOLT",
    description: "Offline search for students without internet access.",
    image: "/images/projects/jolt.png",
  },
  {
    id: "coming-soon",
    title: "Coming soon",
    comingSoon: true,
  },
];
