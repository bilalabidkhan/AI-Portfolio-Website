// Navigation-related types
export interface NavLink {
  name: string;
  href: string;
  icon?: string;
}

export interface NavMenu {
  logoText: string;
  navLinks: NavLink[];
}

export interface NavbarProps {
  navData: NavMenu;
}

// Footer-related types
export interface FooterLeftSection {
  name: string;
  bio: string;
}

export interface SocialLink {
  platform: "facebook" | "instagram" | "linkedin" | "github" | "gmail";
  url: string;
  icon: string;
}

export interface FooterContent {
  leftSection: FooterLeftSection;
  middleSection: NavMenu;
  rightSection: SocialLink[];
  copyrightText: string;
}

export interface FooterProps {
  footerData: FooterContent;
}

// Skills-related types
export interface SkillItem {
  name: string;
  percentage: number;
  icon: string;
  category: 'frontend' | 'backend' | 'tools' | 'ai';
}

export interface SkillCategory {
  name: "Frontend" | "Backend" | "Tools" | "AI Developer Skills";
  skills: SkillItem[];
}

export interface SkillsProps {
  skillsData: SkillCategory[];
}