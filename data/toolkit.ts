import {
  CodeXml,
  Monitor,
  Server,
  Database,
  Cloud,
  FlaskConical,
  Settings,
  Cpu,
} from "lucide-react";

import type { ToolkitCategory } from "@/types/toolkit";

export const toolkit: ToolkitCategory[] = [
  {
    id: "languages",
    title: "Languages & markup",
    icon: CodeXml,
    skills: [
      "JavaScript (ES6+)",
      "TypeScript",
      "SQL",
      "HTML5",
      "CSS3",
      "Pug",
      "Handlebars",
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: Monitor,
    skills: ["React", "Next.js", "Webpack", "Responsive web design"],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    icon: Server,
    skills: ["Node.js", "Express", "REST APIs", "Microservices"],
  },
  {
    id: "databases",
    title: "Databases & search",
    icon: Database,
    skills: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Firebase",
      "Apache Solr",
      "MySQL Workbench",
    ],
  },
  {
    id: "cloud",
    title: "Cloud & infrastructure",
    icon: Cloud,
    skills: ["Amazon EC2", "Amazon S3", "NGINX", "Docker"],
  },
  {
    id: "testing",
    title: "Testing & observability",
    icon: FlaskConical,
    skills: [
      "Jest",
      "Cypress",
      "Mocha",
      "Enzyme",
      "k6",
      "Loader.io",
      "New Relic APM",
      "Amazon CloudWatch",
    ],
  },
  {
    id: "tools",
    title: "Development tools",
    icon: Settings,
    skills: ["Git", "GitHub", "Jira"],
  },
  {
    id: "ai",
    title: "AI development",
    icon: Cpu,
    skills: ["OpenAI API", "LLM applications", "Gemini API"],
    note: "Currently developing in Python and AI/ML.",
  },
];
