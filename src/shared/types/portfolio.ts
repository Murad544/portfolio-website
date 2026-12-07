export type WallpaperPreset =
  | "teal98"
  | "slateNeo"
  | "vaporGrid"
  | "obsidian"
  | "paper98";

export type ProjectCategory = "Web" | "Mobile" | "Creative" | "Enterprise";
export type ProjectStatus = "LIVE" | "IN PROGRESS" | "ARCHIVED";

export interface IProfileData {
  name: string;
  handle: string;
  title: string;
  tagline: string;
  location: string;
  availability: string;
  summary: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  domain: string;
  avatarBadge: string;
}

export interface IProjectItem {
  id: string;
  slug: string;
  name: string;
  url: string;
  fallbackUrl?: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  year: string;
  role: string;
  shortDescription: string;
  description: string;
  techStack: string[];
  highlights: string[];
  icon: string;
  accentColor: string;
}

export interface IExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  current: boolean;
  bullets: string[];
}

export interface IEducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  gpa: string;
}

export interface ISkillGroup {
  id: string;
  label: string;
  items: string[];
}

export interface ILanguageItem {
  id: string;
  name: string;
  level: string;
}

export interface IOsConfig {
  osName: string;
  version: string;
  wallpaper: WallpaperPreset;
  neoMode: boolean;
  crtScanlines: boolean;
  bootScreenEnabled: boolean;
  dosMotd: string;
  defaultSynthTrack: number;
  startMenuGreeting: string;
}

export interface IPortfolioData {
  profile: IProfileData;
  projects: IProjectItem[];
  experiences: IExperienceItem[];
  education: IEducationItem[];
  skillGroups: ISkillGroup[];
  languages: ILanguageItem[];
  osConfig: IOsConfig;
  updatedAt: string;
}

export interface IContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  body: string;
  read: boolean;
  createdAt: string;
}

export interface IAuthSession {
  authenticated: boolean;
  usingDefaultPassword?: boolean;
}
