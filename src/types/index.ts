export interface Profile {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  avatar: string;
  resumeUrl: string;
}

export interface Skill {
  name: string;
  category: "ai" | "mlops" | "cloud" | "tools" | "languages";
  icon?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface ProjectDetail {
  overview: string;
  role: string;
  duration: string;
  team: string;
  challenges: string[];
  workflow: string[];
  results: string[];
}

export interface Project {
  id: string;
  illustrationId: string;
  image?: string;       // path to screenshot in /public, e.g. "/screenshots/proj-1.png"
  title: string;
  description: string;
  tags: string[];
  detail: ProjectDetail;
  liveUrl?: string;
  repoUrl?: string;
}

export interface ContactLink {
  label: string;
  url: string;
  icon: string;
}

export interface Contact {
  headline: string;
  subtext: string;
  email: string;
  links: ContactLink[];
}
