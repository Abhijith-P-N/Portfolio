export interface Profile {
  name: string;
  role: string;
  headline: string;
  bio: string;
  email: string;
  github: string;
  githubHandle: string;
  linkedin: string;
  linkedinHandle: string;
  location: string;
  focus: string[];
  status: string;
  available: boolean;
}

export type SkillCategoryId =
  | "security"
  | "languages"
  | "frontend"
  | "backend"
  | "infra"
  | "tooling";

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  skills: string[];
}

export type ProjectSecurityDetail = string;

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  technologies: string[];
  features: string[];
  security: string[];
  architecture?: {
    title: string;
    layers?: { label: string; caption?: string; level?: number }[];
    diagram?: { from: string; to: string; label?: string }[];
  };
  implementation?: string[];
  score?: number;
  links?: { label: string; url: string }[];
}

export interface Certification {
  title: string;
  issuer: string;
  category: string;
}

export interface ContactInfo {
  email: string;
  github: string;
  linkedin: string;
}
