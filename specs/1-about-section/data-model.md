# Data Model: About Section

## Overview
This document defines the data structures used in the About Section of the portfolio website.

## Entity Definitions

### ProfessionalProfile
Represents the developer's professional identity and background.

**Fields**:
- `title`: string - Professional title (e.g., "Web Developer & AI Developer")
- `description`: string - Detailed professional introduction
- `expertise`: string[] - Array of technical expertise (e.g., ["React", "Next.js", "Tailwind CSS", "JavaScript"])
- `interests`: string[] - Array of professional interests (e.g., ["AI", "Generative AI", "AI agents & chatbots"])

**Validation Rules**:
- `title` must be a non-empty string
- `description` must be a non-empty string
- `expertise` must be an array with at least one element
- `interests` must be an array with at least one element

**Sample Data**:
```javascript
{
  title: "Web Developer & AI Developer",
  description: "Passionate about creating clean UI/UX experiences and building scalable solutions with modern technologies...",
  expertise: ["React", "Next.js", "Tailwind CSS", "JavaScript"],
  interests: ["AI", "Generative AI", "AI agents & chatbots", "Continuous Learning"]
}
```

### EducationEntry
Represents an educational milestone with associated information.

**Fields**:
- `id`: string - Unique identifier for the entry
- `institution`: string - Name of the educational institution
- `degree`: string - Degree or qualification obtained
- `years`: string - Duration of study (e.g., "2018 – 2020")
- `status`: "completed" | "in-progress" - Current status of the education
- `icon`: string - Optional icon identifier for display

**Validation Rules**:
- `id` must be a unique non-empty string
- `institution` must be a non-empty string
- `degree` must be a non-empty string
- `years` must be a non-empty string in the format "YYYY – YYYY" or "YYYY – Present"
- `status` must be either "completed" or "in-progress"

**State Transitions**:
- An entry can transition from "in-progress" to "completed" when studies are finished
- An entry with "completed" status is final and should not change

**Sample Data**:
```javascript
{
  id: "matriculation",
  institution: "High School",
  degree: "Matriculation",
  years: "2018 – 2020",
  status: "completed",
  icon: "FaCheck"
}
```

## Relationships

### AboutSection Composition
The AboutSection component composes:
- One ProfessionalProfile entity
- Multiple EducationEntry entities (typically 3 as specified in requirements)

## Data Flow

### From Data Model to UI
1. ProfessionalProfile data populates the right column of the About section
2. Array of EducationEntry objects populate the left column timeline
3. Status field determines the icon displayed (checkmark for completed, clock for in-progress)
4. Years field is displayed prominently for each education entry

### Static vs Dynamic Data
- All data for this section is static and defined at build time
- No runtime data fetching required for this section
- Content comes from the component props or static configuration

## Constraints

### Display Constraints
- Maximum of 5 education entries recommended for visual clarity
- Professional description should be concise (under 300 characters recommended)
- Years format must follow the pattern "YYYY – YYYY" or "YYYY – Present"

### Accessibility Constraints
- All text must meet WCAG contrast requirements
- Interactive elements must be keyboard navigable
- Status indicators must have appropriate aria labels for screen readers