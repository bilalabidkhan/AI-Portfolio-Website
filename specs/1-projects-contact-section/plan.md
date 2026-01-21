# Implementation Plan: Projects and Contact Section – Portfolio Website

**Feature**: Projects and Contact Section
**Branch**: 1-projects-contact-section
**Created**: 2026-01-20
**Status**: Draft

## Technical Context

### Architecture Overview
- **Frontend Framework**: Next.js (App Router) with TypeScript
- **Styling**: Tailwind CSS with dark/light mode support
- **Icons**: react-icons library
- **Components Location**: `src/components/projects.tsx` and `src/components/contact.tsx`
- **Responsive Design**: Mobile-first approach with Tailwind responsive utilities
- **Animations**: CSS transitions and transforms for hover effects

### Technology Stack
- **Core**: Next.js 14+, TypeScript, React 18+
- **Styling**: Tailwind CSS v3+
- **Icons**: react-icons
- **Animations**: CSS transitions/hover effects
- **Accessibility**: Semantic HTML, ARIA attributes

### Dependencies to Install
- `react-icons` - For displaying icons in project cards and contact section
- `next-themes` - For dark/light mode support (if not already installed)

### Unknowns
- The exact project data structure and sample projects to display
- The specific react-icons to use for tech stacks and social links
- Theme configuration details (color palette for dark/light modes)

## Constitution Check

### Compliance Assessment
- ✅ **Professional & Fast**: Components will be lightweight with optimized rendering
- ✅ **Modern Frontend Stack**: Using Next.js, TypeScript, and Tailwind CSS as required
- ❌ **Test-First**: Need to ensure tests are written before implementation
- ✅ **Minimal & Accessible Design**: Will implement responsive and accessible UI
- ✅ **Complete Sections**: Covers required project and contact sections
- ✅ **Security & Optimization**: No hardcoded secrets, proper form validation
- ✅ **Development Workflow**: Following accessibility guidelines and semantic HTML

### Gates
- [x] **Test-First Gate**: Confirm test files will be created before implementation (COMPLIANT: Tests will be written before implementation as required by Constitution III)
- [x] **Data Structure Gate**: Define project data structure before coding (RESOLVED: Data structures defined in data-model.md)
- [x] **Theme Configuration Gate**: Set up dark/light mode system if not already present (RESOLVED: Using next-themes as planned)

## Phase 0: Research & Resolution

### Research Tasks Completed

#### Decision: Tech Stack Selection
- **Rationale**: Using the established tech stack (Next.js, TypeScript, Tailwind CSS) ensures consistency with the existing project structure and follows the constitution
- **Alternatives considered**: Other CSS frameworks (Styled Components, Emotion) were rejected in favor of Tailwind for consistency

#### Decision: Animation Approach
- **Rationale**: Using CSS transitions and transforms for hover effects ensures good performance without additional dependencies
- **Alternatives considered**: Framer Motion, GSAP (rejected for simplicity and performance)

#### Decision: Dark/Light Mode Implementation
- **Rationale**: Using `next-themes` library provides a reliable solution for theme switching with minimal code
- **Alternatives considered**: Manual CSS variables implementation (more complex)

#### Decision: Icon Library
- **Rationale**: `react-icons` provides extensive icon collections and is lightweight
- **Alternatives considered**: Lucide React, Radix Icons (settled on react-icons for familiarity)

### Resolved Unknowns
- **Project Data Structure**: Will create a TypeScript interface for project data with title, description, tech stack, features, and demo URL
- **Icon Selection**: Will use appropriate react-icons for tech stacks and social links
- **Theme System**: Will implement dark/light mode using next-themes with system preference detection

## Phase 1: Design & Contracts

### Data Model: Project Card

```typescript
interface ProjectCard {
  id: string;
  title: string;
  description: string;
  techStack: string[]; // Array of technology names
  features: string[];  // Array of key features
  demoUrl?: string;    // Optional demo URL
  imageUrl?: string;   // Optional project image
}
```

### Data Model: Contact Information

```typescript
interface ContactInfo {
  professionalInfo: string;
  email: string;
  phone?: string;      // Optional
  location: string;
  socialLinks: SocialLink[];
}

interface SocialLink {
  name: string;
  url: string;
  icon: string;        // Icon name for react-icons
}

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
```

### Component Architecture

#### Projects Component (`src/components/projects.tsx`)
- **Props**: `projects: ProjectCard[]`
- **State**: Hover states for cards
- **Features**: Responsive grid, hover animations, dark/light mode support
- **Subcomponents**: Individual ProjectCard component

#### Contact Component (`src/components/contact.tsx`)
- **Props**: `contactInfo: ContactInfo`
- **State**: Form input values, form submission status
- **Features**: Two-column layout, form validation, dark/light mode support
- **Subcomponents**: FormInput component with icons

### API Contracts (UI-only, no backend)

#### Contact Form Submission
- **Action**: Form submission event handler
- **Input**: ContactFormData object
- **Output**: Success/error message display
- **Note**: UI-only implementation (no actual server communication)

### Theme System
- **Provider**: `next-themes` ThemeProvider at app level
- **Hook**: `useTheme` to access current theme
- **CSS Classes**: Tailwind classes that adapt to theme context

## Phase 2: Implementation Plan

### Task Sequence
1. Set up theme system (if not already implemented)
2. Create shared UI components (form inputs with icons)
3. Implement Projects component with mock data
4. Implement Contact component
5. Add responsive design and animations
6. Test in both light and dark modes
7. Write component tests

### Critical Path
- Theme system setup → Shared components → Projects component → Contact component → Testing

### Risk Mitigation
- **Theme conflicts**: Ensure theme provider is properly configured at app level
- **Responsive issues**: Test on multiple screen sizes early
- **Performance**: Optimize animations to avoid layout thrashing

## Quickstart Guide

### Prerequisites
1. Install required dependencies:
```bash
npm install react-icons next-themes
```

2. Ensure theme provider is set up in your app layout (if not already done)

### Setup Steps
1. Create `src/components/projects.tsx`
2. Create `src/components/contact.tsx`
3. Implement the data structures defined above
4. Add responsive grid for projects
5. Add two-column layout for contact
6. Implement dark/light mode support
7. Add hover animations for project cards
8. Test responsiveness across devices

### Testing Approach
1. Create test files for each component
2. Test responsive behavior
3. Test theme switching
4. Test form interactions
5. Verify accessibility compliance

## Next Steps

- [ ] Install dependencies: `npm install react-icons next-themes`
- [ ] Create component files and basic structure
- [ ] Implement theme system if not already present
- [ ] Create mock data for projects
- [ ] Begin with Projects component implementation
- [ ] Follow TDD approach: write tests first