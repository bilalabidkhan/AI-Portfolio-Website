# Quickstart Guide: Navbar, Skills & Footer Components

## Overview
This guide provides a quick introduction to implementing and using the navbar, skills, and footer components for Muhammad Bilal Khan's portfolio.

## Prerequisites
- Node.js and npm/yarn installed
- Next.js project set up (per constitution requirements)
- Tailwind CSS configured in the project
- TypeScript configured in the project
- Framer Motion and react-icons installed (from previous features)

## Installation

### 1. Verify Dependencies
Ensure these dependencies are installed in your project:
- react
- react-dom
- next
- typescript
- tailwindcss
- framer-motion
- react-icons

### 2. Component Setup
The components are located in the following files:
- Navbar: `src/components/Navbar/Navbar.tsx`
- Skills: `src/components/Skills/Skills.tsx`
- Footer: `src/components/Footer/Footer.tsx`

## Basic Usage

### 1. Navbar Component
```tsx
import Navbar from '@/components/Navbar/Navbar';

const navData = {
  logoText: "Muhammad Bilal Khan",
  navLinks: [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Skills", href: "/skills" },
    // ... other links
  ]
};

const Layout = () => {
  return (
    <div>
      <Navbar navData={navData} />
      {/* Other page content */}
    </div>
  );
};
```

### 2. Skills Component
```tsx
import Skills from '@/components/Skills/Skills';

const skillsData = [
  {
    name: "Frontend",
    skills: [
      { name: "JavaScript", percentage: 90, icon: "FaJs", category: "frontend" },
      { name: "React", percentage: 85, icon: "FaReact", category: "frontend" },
      // ... other skills
    ]
  },
  // ... other categories
];

const SkillsPage = () => {
  return (
    <div>
      <Skills skillsData={skillsData} />
    </div>
  );
};
```

### 3. Footer Component
```tsx
import Footer from '@/components/Footer/Footer';

const footerData = {
  leftSection: {
    name: "Bilal Khan",
    bio: "Passionate developer with expertise in modern web technologies."
  },
  middleSection: {
    logoText: "Muhammad Bilal Khan",
    navLinks: [
      { name: "Home", href: "/" },
      { name: "About", href: "/about" },
      // ... other links
    ]
  },
  rightSection: [
    { platform: "github", url: "https://github.com/username", icon: "FaGithub" },
    { platform: "linkedin", url: "https://linkedin.com/in/username", icon: "FaLinkedin" },
    // ... other social links
  ],
  copyrightText: "© 2026 Muhammad Bilal Khan. All rights reserved."
};

const Layout = () => {
  return (
    <div>
      {/* Other page content */}
      <Footer footerData={footerData} />
    </div>
  );
};
```

## Key Features

### Navbar Features
- Responsive design with hamburger menu on mobile
- Theme toggle functionality
- Smooth hover animations
- Accessible navigation structure

### Skills Features
- Four skill categories (Frontend, Backend, Tools, AI Developer Skills)
- Animated progress bars that trigger on scroll
- Card-based responsive layout
- Icons and percentage indicators for each skill

### Footer Features
- Three-column layout (left, middle, right sections)
- Social media links with icons
- Quick navigation links
- Copyright information

## Configuration Options

### Component Props
All components accept data objects as props to customize their content:

- `Navbar` accepts `navData` with logo text and navigation links
- `Skills` accepts `skillsData` with organized skill categories
- `Footer` accepts `footerData` with all footer content

## Theming

All components integrate with the application's theme system through CSS variables and Tailwind's dark mode support.

## Accessibility Features

- Semantic HTML structure
- Proper ARIA attributes
- Keyboard navigation support
- Screen reader compatibility
- Sufficient color contrast in both themes

## Development Tips

1. **Testing Responsiveness**: Verify that the hamburger menu appears and functions correctly on mobile screen sizes
2. **Theme Testing**: Ensure all components look good in both light and dark themes
3. **Animation Performance**: Test that scroll-triggered animations perform smoothly
4. **Link Validation**: Verify all navigation and social media links function correctly