import type { LucideIcon } from "lucide-react";

export interface ToolkitCategory {
  id: string;
  title: string;
  icon: LucideIcon;
  skills: string[];
  note?: string;
}
