// TypeScript interfaces for the projects and contact sections

export interface ProjectCard {
  id: string;
  title: string;
  description: string;
  image: string;
  techStack: string[]; // Array of technology names
  features: string[];  // Array of key features
  demoUrl?: string;    // Optional demo URL
  imageUrl?: string;   // Optional project image
}

export interface ContactInfo {
  professionalInfo: string;
  email: string;
  phone?: string;      // Optional
  location: string;
  socialLinks: SocialLink[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;        // Icon name for react-icons
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}