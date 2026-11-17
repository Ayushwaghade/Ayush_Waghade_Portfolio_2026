export interface ParsedIntent {
  role: string;
  seniority: 'Junior' | 'Mid' | 'Senior' | 'Lead' | 'Founding' | 'General';
  companyStage: 'Early Startup' | 'Growth / Scaleup' | 'Enterprise / Big Tech' | 'Agency / Studio' | 'General';
  tone: 'scrappy & direct' | 'systematic & technical' | 'balanced & impact-driven';
  targetStack: string[];
  keyFocus: string[];
  intentSummary: string;
  sourceText?: string;
  confidence: number;
  isCustomQuery: boolean;
}

export interface AdaptiveHighlight {
  domain: string; // e.g. 'ai', 'fullstack', 'systems', 'startup'
  headline: string;
  summary: string;
  bullets: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  primaryDomain: 'ai-ml' | 'fullstack' | 'realtime-systems' | 'devtools';
  stack: string[];
  metrics: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  adaptiveHighlights: AdaptiveHighlight[];
  matchTags: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  bullets: string[];
  skills: string[];
  domains: string[];
}

export interface SkillCategory {
  name: string;
  skills: {
    name: string;
    level?: string;
    tags: string[];
  }[];
}

export interface Achievement {
  title: string;
  event: string;
  year: string;
  description: string;
  badge?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  credentialUrl?: string;
}

export interface Education {
  degree: string;
  institution: string;
  score: string;
  period: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  defaultBio: string;
  education: Education[];
  certifications: Certification[];
  achievements: Achievement[];
  skills: SkillCategory[];
  projects: Project[];
  experience: Experience[];
}

export interface ProjectScore {
  projectId: string;
  score: number; // 0 - 100
  matchReasons: string[];
  matchingSkills: string[];
  highlight: AdaptiveHighlight;
}
