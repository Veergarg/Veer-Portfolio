export interface Project {
  title: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  status: "Live" | "In Development" | "Upcoming";
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface Skill {
  name: string;
  category: "Frontend" | "Backend" | "Mobile" | "AI/ML" | "Tools";
}