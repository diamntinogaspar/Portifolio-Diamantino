export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status?: string;
  current?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  responsibilities: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  institution: string;
  year: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  status: string;
  featured: boolean;
  description: string;
  objective: string;
  technologies: string[];
  highlights: string[];
  image: string;
  imageAlt: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface TechnicalSkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface ValueItem {
  title: string;
  description: string;
}
