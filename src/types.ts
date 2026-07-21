export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  category: string;
  tags: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
  audioUrl?: string; // Associated music/audio track (e.g. Base64 uploaded file or external MP3)
  isFeatured: boolean;
  isLive: boolean;
  stats?: { label: string; value: string }[];
  fileUrl?: string; // Base64 or URL uploaded product files
  fileName?: string; // Custom file name
}

export interface Skill {
  name: string;
  category: 'Web' | 'AI/ML' | 'Design' | 'Automation' | 'Tools' | 'Music';
  level: number; // percentage 0-100
  iconName: string;
}

export interface TimelineItem {
  id: string;
  year: string;
  category: 'Education' | 'Project' | 'Achievement' | 'Skill' | 'Future';
  title: string;
  subtitle: string;
  description: string;
  points?: string[];
  iconName: string;
  logoUrl?: string; // Custom logo/image for the timeline entry
}

export interface Achievement {
  id: string;
  title: string;
  category: 'Certificate' | 'Award' | 'Recognition' | 'Badge';
  issuer: string;
  year: string;
  description: string;
  iconName: string;
  highlight?: string;
  imageUrl?: string; // Custom image for the achievement
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
  duration: string;
}

export interface SocialLink {
  id: string; // Added ID for easier management
  name: string;
  url: string;
  iconName: string;
  color: string;
  glowColor: string;
}

export interface PortfolioData {
  personalInfo: {
    name: string;
    title: string;
    subtitle: string;
    bio: string;
    resumeUrl: string;
    resumeFileName?: string;
    avatarUrl: string;
    logoUrl?: string; // Added custom app logo
    currentFocus?: string;
    interests?: string;
    
    // About Section Extended Fields
    aboutStoryTitle?: string;
    aboutStoryParagraph1?: string;
    aboutStoryParagraph2?: string;
    aboutStoryParagraph3?: string;
    aboutStoryBullet1Label?: string;
    aboutStoryBullet1Text?: string;
    aboutStoryBullet2Label?: string;
    aboutStoryBullet2Text?: string;
    aboutStoryBullet3Label?: string;
    aboutStoryBullet3Text?: string;

    aboutExperienceTitle?: string;
    aboutExperienceTimeline?: {
      period: string;
      role: string;
      company: string;
      desc: string;
    }[];

    aboutMissionTitle?: string;
    aboutMissionParagraph1?: string;
    aboutMissionParagraph2?: string;
    aboutMissionGrid1Title?: string;
    aboutMissionGrid1Desc?: string;
    aboutMissionGrid2Title?: string;
    aboutMissionGrid2Desc?: string;
    aboutMissionGrid3Title?: string;
    aboutMissionGrid3Desc?: string;

    // Skill Matrix Scores
    skillMatrixWeb?: number;
    skillMatrixAIML?: number;
    skillMatrixDesign?: number;
    skillMatrixAutomation?: number;
    skillMatrixTools?: number;
    skillMatrixMusic?: number;

    stats: {
      label: string;
      value: string;
      suffix: string;
    }[];
  };
  projects: Project[];
  skills: Skill[];
  timeline: TimelineItem[];
  achievements: Achievement[];
  socialLinks: SocialLink[];
  services: Service[];
  testimonials: Testimonial[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatarUrl: string;
}

export interface ThemeSettings {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  background: string;
  themeName?: string;
}
