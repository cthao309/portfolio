export interface Project {
  id: string;
  title: string;
  role?: string;
  technologies?: string[];
  description?: string;
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  comingSoon?: boolean;
}
