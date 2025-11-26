export interface ProfileData {
  headline: string;
  about: string;
  experience: ExperienceItem[];
  followers?: number;
  engagement?: number;
  url?: string;
}

export interface ExperienceItem {
  title: string;
  company: string;
  duration: string;
  description: string;
}

export interface CardData {
  title: string;
  bullets: string[];
  improved?: string;
  score?: number;
}

export interface BannerTemplate {
  id: string;
  name: string;
  gradient: string;
  pattern: 'dots' | 'grid' | 'waves' | 'solid';
  preview: string;
}

export interface ContentIdea {
  topic: string;
  angle: string;
  cta: string;
  day: string;
}

export interface PostGeneration {
  content: string;
  hashtags: string[];
  callToAction: string;
}

export interface KeywordAnalysis {
  keywords: string[];
  missing: string[];
  density: number;
  suggestions: string[];
}
