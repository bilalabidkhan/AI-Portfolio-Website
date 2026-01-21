// Developer Profile Types
export interface ContactInfo {
  email: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  twitter?: string;
  facebook?: string;
}

export interface DeveloperProfile {
  name: string;
  role: string;
  profileImage: string;
  bio: string;
  contactInfo: ContactInfo;
}

// Skills Types
export interface Skill {
  name: string;
  proficiency: 'Expert' | 'Intermediate' | 'Beginner';
  icon?: string;
}

export interface Skills {
  frontend: Skill[];
  ai: Skill[];
  tools: Skill[];
}

// Projects Types
export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  demoLink: string;
  githubLink?: string;
  thumbnail: string;
  features?: string[];
}

// Contact Form Types
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// Form State Management
export type FormState = 'initial' | 'submitting' | 'success' | 'error';