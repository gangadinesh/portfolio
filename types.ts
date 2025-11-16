export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string[];
  technologies: string[];
}

export interface Project {
  name: string;
  subtitle: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  sourceUrl?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  cgpa: string;
}