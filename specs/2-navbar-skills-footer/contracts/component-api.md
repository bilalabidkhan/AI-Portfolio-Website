# Component Contracts: Navbar, Skills & Footer

## Overview
This document defines the API contracts for the Navbar, Skills, and Footer components in Muhammad Bilal Khan's portfolio.

## Navbar Component

### Component Details
- **Name**: Navbar
- **Location**: `src/components/Navbar/Navbar.tsx`
- **Type**: React Functional Component
- **Language**: TypeScript

### Props Interface
```typescript
interface NavbarProps {
  /**
   * Navigation data to display in the navbar
   */
  navData: {
    /**
     * Text to display as the logo in the navbar
     * @example "Muhammad Bilal Khan"
     */
    logoText: string;

    /**
     * Array of navigation links to display
     */
    navLinks: Array<{
      /**
       * Text to display for the navigation link
       * @example "Home"
       */
      name: string;

      /**
       * URL path for the navigation link
       * @example "/"
       */
      href: string;

      /**
       * Optional icon identifier for mobile menu
       * @example "FaHome"
       */
      icon?: string;
    }>;
  };
}
```

### Component Behavior
- Displays logo text prominently at the start of the navbar
- Shows navigation links horizontally on desktop screens
- Transforms into hamburger menu on mobile screens (<768px)
- Includes theme toggle button for light/dark mode switching
- Applies smooth hover animations to interactive elements
- Responds to theme changes through context

### Events and Callbacks
- Clicking the hamburger menu toggles mobile menu visibility
- Clicking theme toggle button switches between light and dark modes
- Navigation links trigger page navigation

## Skills Component

### Component Details
- **Name**: Skills
- **Location**: `src/components/Skills/Skills.tsx`
- **Type**: React Functional Component
- **Language**: TypeScript

### Props Interface
```typescript
interface SkillsProps {
  /**
   * Organized skills data to display
   */
  skillsData: Array<{
    /**
     * Name of the skill category
     * @example "Frontend"
     */
    name: "Frontend" | "Backend" | "Tools" | "AI Developer Skills";

    /**
     * Array of skills in this category
     */
    skills: Array<{
      /**
       * Name of the skill
       * @example "JavaScript"
       */
      name: string;

      /**
       * Proficiency percentage for the skill (0-100)
       * @example 90
       */
      percentage: number;

      /**
       * Icon identifier from react-icons
       * @example "FaJs"
       */
      icon: string;

      /**
       * Category classification for the skill
       * @example "frontend"
       */
      category: 'frontend' | 'backend' | 'tools' | 'ai';
    }>;
  }>;
}
```

### Component Behavior
- Displays skill categories in organized layout
- Shows each skill with icon, name, and percentage indicator
- Renders progress bars that animate when scrolled into view
- Uses card-based responsive layout
- Applies hover animations to interactive elements
- Responds to theme changes

### Events and Callbacks
- Scroll-triggered animations activate when progress bars enter viewport
- Hover effects apply to skill cards

## Footer Component

### Component Details
- **Name**: Footer
- **Location**: `src/components/Footer/Footer.tsx`
- **Type**: React Functional Component
- **Language**: TypeScript

### Props Interface
```typescript
interface FooterProps {
  /**
   * Footer content to display
   */
  footerData: {
    /**
     * Content for the left section of the footer
     */
    leftSection: {
      /**
       * Name to display in the footer
       * @example "Bilal Khan"
       */
      name: string;

      /**
       * Professional paragraph about the person
       * @example "Passionate developer with expertise in modern web technologies."
       */
      bio: string;
    };

    /**
     * Content for the middle section of the footer (quick links)
     */
    middleSection: {
      /**
       * Navigation links to display in the footer
       */
      navLinks: Array<{
        /**
         * Text to display for the navigation link
         * @example "Home"
         */
        name: string;

        /**
         * URL path for the navigation link
         * @example "/"
         */
        href: string;
      }>;
    };

    /**
     * Content for the right section of the footer (social links)
     */
    rightSection: Array<{
      /**
       * Social media platform identifier
       * @example "github"
       */
      platform: "facebook" | "instagram" | "linkedin" | "github" | "gmail";

      /**
       * URL to the social media profile
       * @example "https://github.com/username"
       */
      url: string;

      /**
       * Icon identifier from react-icons
       * @example "FaGithub"
       */
      icon: string;
    }>;

    /**
     * Copyright text to display in the footer
     * @example "© 2026 Muhammad Bilal Khan. All rights reserved."
     */
    copyrightText: string;
  };
}
```

### Component Behavior
- Displays three-column layout (left, middle, right sections)
- Shows professional info in left section
- Shows quick links in middle section
- Shows social links with icons in right section
- Shows copyright text at the bottom
- Applies hover animations to interactive elements
- Responds to theme changes
- Maintains responsive layout across all device sizes

### Events and Callbacks
- Social media links open in new tabs when clicked
- Quick navigation links trigger page navigation
- Hover effects apply to all interactive elements

## Common Dependencies

### Runtime Dependencies
- `react`: "^18.0.0"
- `framer-motion`: "^10.0.0"
- `react-icons`: "^4.0.0"
- `tailwindcss`: "^3.0.0"

### Development Dependencies
- `@types/react`: "^18.0.0"
- `typescript`: "^4.0.0"

## Accessibility Compliance

### ARIA Attributes
- Proper navigation landmarks
- Button roles for interactive elements
- Appropriate heading hierarchy
- Focus management for keyboard users

### Keyboard Navigation
- All interactive elements (links, buttons) are keyboard accessible
- Logical tab order following visual sequence
- Visible focus indicators

### Screen Reader Compatibility
- Proper semantic markup
- Descriptive text for icons
- Landmark regions defined
- Sufficient color contrast in both themes

## Performance Requirements

### Animation Performance
- Scroll-triggered animations should maintain 60fps
- Hover animations should be smooth and responsive
- No layout thrashing during animations

### Bundle Size
- Components should not significantly impact bundle size
- Tree-shaking friendly imports from dependencies
- Minimal external dependencies