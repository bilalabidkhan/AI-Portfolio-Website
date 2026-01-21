// Interface for representing the developer's professional identity and background
export interface ProfessionalProfile {
  title: string;           // Professional title (e.g., "Web Developer & AI Developer")
  description: string;     // Detailed professional introduction
  expertise: string[];     // Array of technical expertise (e.g., ["React", "Next.js", "Tailwind CSS", "JavaScript"])
  interests: string[];     // Array of professional interests (e.g., ["AI", "Generative AI", "AI agents & chatbots"])
}

// Interface for representing an educational milestone with associated information
export interface EducationEntry {
  id: string;              // Unique identifier for the entry
  institution: string;     // Name of the educational institution
  degree: string;          // Degree or qualification obtained
  years: string;           // Duration of study (e.g., "2018 – 2020")
  status: 'completed' | 'in-progress'; // Current status of the education
  icon?: string;           // Optional icon identifier for display
}