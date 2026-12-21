import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "plant-ai",
    title: "Plant and Herb Identification AI",
    description:
      "Built a plant identification system integrating PlantNet and Google Gemini with automated evidence retrieval, ranking, and AI response validation.",
    image: "/images/projects/plant-ai.png",
    liveUrl: "https://plant-ai-delta.vercel.app/",
    githubUrl: "https://github.com/cthao309/plant-ai",
  },
  {
    id: "jolt",
    title: "JOLT",
    description:
      "Collaborated on an offline search engine using Node.js, Express.js, Apache Solr, and NGINX to process and index PDFs, Word documents, videos, and Stack Overflow data for students without internet access.",
    image: "/images/projects/jolt.png",
  },
  {
    id: "coming-soon",
    title: "Coming soon",
    comingSoon: true,
  },
];
