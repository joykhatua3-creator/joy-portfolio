export type ProjectCategory = "All" | "Full-Stack" | "Real-Time" | "Frontend & Analytics";

export interface Project {
  id: number;
  title: string;
  slug: string;
  description: string;
  problem: string;
  solution: string;
  technicalDecisions: string[];
  lessonsLearned: string[];
  image: string;
  technologies: string[];
  features: string[];
  category: Exclude<ProjectCategory, "All">;
  github: string;
  liveDemo: string;
  featured: boolean;
  role: string;
  timeline: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface TimelineItem {
  id: string;
  type: "education" | "experience" | "certification";
  title: string;
  organization: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
}
