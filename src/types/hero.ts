export interface CTAButton {
  text: string;
  link: string;
  icon?: string;
  variant?: 'primary' | 'secondary';
}

export interface HeroContent {
  name: string;
  roleTexts: string[];
  bio: string;
  ctaButtons: CTAButton[];
}

export interface HeroProps {
  heroData: HeroContent;
}