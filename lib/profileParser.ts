import { ProfileData, ExperienceItem } from '@/types';

export function parseProfileText(text: string): ProfileData {
  const lines = text.split('\n').filter(line => line.trim());

  const profile: ProfileData = {
    headline: '',
    about: '',
    experience: [],
  };

  let currentSection = '';
  let currentExperience: Partial<ExperienceItem> = {};

  for (const line of lines) {
    const lower = line.toLowerCase();

    if (lower.includes('headline') || lower.includes('title:')) {
      currentSection = 'headline';
      profile.headline = line.split(':')[1]?.trim() || lines[lines.indexOf(line) + 1] || '';
    } else if (lower.includes('about') || lower.includes('summary')) {
      currentSection = 'about';
    } else if (lower.includes('experience') || lower.includes('work history')) {
      currentSection = 'experience';
    } else if (currentSection === 'about' && line.length > 20) {
      profile.about += line + ' ';
    } else if (currentSection === 'experience') {
      if (line.includes('•') || line.includes('-')) {
        if (currentExperience.title) {
          profile.experience.push(currentExperience as ExperienceItem);
          currentExperience = {};
        }
        const parts = line.replace(/[•-]/, '').trim().split('|');
        currentExperience.title = parts[0]?.trim() || '';
        currentExperience.company = parts[1]?.trim() || '';
        currentExperience.duration = parts[2]?.trim() || '';
        currentExperience.description = '';
      } else if (currentExperience.title && line.length > 20) {
        currentExperience.description += line + ' ';
      }
    }
  }

  if (currentExperience.title) {
    profile.experience.push(currentExperience as ExperienceItem);
  }

  profile.about = profile.about.trim();

  return profile;
}

export function extractKeywords(text: string): string[] {
  const commonWords = new Set(['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'as', 'is', 'was', 'are', 'were', 'been', 'be', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'should', 'could', 'may', 'might', 'must', 'can', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'them', 'their', 'this', 'that', 'these', 'those']);

  const words = text.toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 3 && !commonWords.has(word));

  const frequency: Record<string, number> = {};
  words.forEach(word => {
    frequency[word] = (frequency[word] || 0) + 1;
  });

  return Object.entries(frequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([word]) => word);
}

export function calculateProfileScore(profile: ProfileData): {
  headline: number;
  about: number;
  experience: number;
  keywords: number;
  overall: number;
} {
  const headlineScore = Math.min(100, (profile.headline.length / 120) * 100);
  const aboutScore = Math.min(100, (profile.about.length / 1000) * 100);
  const experienceScore = Math.min(100, (profile.experience.length / 5) * 100);
  const keywords = extractKeywords(profile.headline + ' ' + profile.about);
  const keywordScore = Math.min(100, (keywords.length / 15) * 100);

  const overall = (headlineScore + aboutScore + experienceScore + keywordScore) / 4;

  return {
    headline: Math.round(headlineScore),
    about: Math.round(aboutScore),
    experience: Math.round(experienceScore),
    keywords: Math.round(keywordScore),
    overall: Math.round(overall),
  };
}
