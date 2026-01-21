# Implementation Plan: Navbar, Skills & Footer – Portfolio Website

**Feature**: Navbar, Skills & Footer – Portfolio Website
**Branch**: 2-navbar-skills-footer
**Created**: 2026-01-20
**Status**: Draft

## Technical Context

The navbar, skills & footer components will be built as React components using TypeScript and Tailwind CSS. The implementation will leverage Framer Motion for animations and react-icons for iconography. The components will be responsive and support both light and dark themes through the existing theme context.

### Architecture Overview

- **Navbar Component Location**: `src/components/Navbar/Navbar.tsx`
- **Skills Component Location**: `src/components/Skills/Skills.tsx`
- **Footer Component Location**: `src/components/Footer/Footer.tsx`
- **Styling**: Tailwind CSS utility classes
- **Animations**: Framer Motion
- **Icons**: react-icons
- **State Management**: React hooks for mobile menu and animation control
- **Responsive Design**: Mobile-first approach with Tailwind responsive prefixes

### Dependencies to Install

- framer-motion (likely already installed from previous feature)
- react-icons (likely already installed from previous feature)

### Technology Choices

- **Framework**: React with TypeScript
- **Styling**: Tailwind CSS (per constitution)
- **Animation**: Framer Motion (smooth animations requirement)
- **Icons**: react-icons (as specified in requirements)
- **Theming**: CSS variables with Tailwind for theme switching (using existing theme context)

## Constitution Check

- ✅ **Professional & Fast**: Components will be lightweight with optimized animations
- ✅ **Modern Frontend Stack**: Using React, TypeScript, and Tailwind CSS per constitution
- ✅ **Test-First**: Will implement TDD approach for the components
- ✅ **Minimal & Accessible Design**: Clean, professional design with accessibility considerations
- ✅ **Complete Sections**: Adding required sections (Navbar, Skills, Footer) as per constitution
- ✅ **Security & Optimization**: No hardcoded secrets, proper component structure
- ✅ **Development Workflow**: Following accessibility guidelines and semantic HTML

## Phase 0: Research & Unknowns Resolution

### Research Tasks

#### 1. Responsive Navigation Implementation
- **Decision**: Implement mobile-first responsive navigation with hamburger menu using React state
- **Rationale**: Provides optimal user experience across all device sizes while keeping implementation simple
- **Alternatives considered**:
  - Separate mobile and desktop navigation components (increases complexity)
  - CSS-only solution (limited interactivity for menu toggle)

#### 2. Animated Progress Bars on Scroll
- **Decision**: Use Intersection Observer API with Framer Motion for scroll-triggered animations
- **Rationale**: Provides smooth, performant animations when elements enter the viewport
- **Alternatives considered**:
  - Scroll event listeners (performance concerns with frequent firing)
  - CSS animations triggered by scroll position (limited control over animation)

#### 3. Skills Data Structure
- **Decision**: Create organized data structure with skill categories, names, icons, and percentages
- **Rationale**: Enables clean, maintainable way to represent skills information
- **Alternatives considered**:
  - Hardcoding skills in component (not maintainable)
  - Separate API calls for skills (unnecessary complexity for static data)

#### 4. Social Media Integration
- **Decision**: Predefined list of social media platforms with corresponding icons and URLs
- **Rationale**: Provides consistent social media presence with easy customization
- **Alternatives considered**:
  - Dynamic social media configuration (over-engineering for portfolio site)

## Phase 1: Data Model & Contracts

### Data Model: Navigation Menu

**Interface**: `NavMenu`
- `logoText`: string - Text to display as logo ("Muhammad Bilal Khan")
- `navLinks`: Array of objects with:
  - `name`: string - Link text ("Home", "About", etc.)
  - `href`: string - URL path ("/", "/about", etc.)
  - `icon`: string - Optional icon identifier for mobile menu

### Data Model: Skill Item

**Interface**: `SkillItem`
- `name`: string - Name of the skill ("JavaScript", "React", etc.)
- `percentage`: number - Proficiency percentage (0-100)
- `icon`: string - Icon identifier from react-icons
- `category`: "frontend" | "backend" | "tools" | "ai" - Category of the skill

### Data Model: Skill Category

**Interface**: `SkillCategory`
- `name`: "Frontend" | "Backend" | "Tools" | "AI Developer Skills" - Category name
- `skills`: SkillItem[] - Array of skills in this category

### Data Model: Social Link

**Interface**: `SocialLink`
- `platform`: "facebook" | "instagram" | "linkedin" | "github" | "gmail" - Platform identifier
- `url`: string - Link to the social media profile
- `icon`: string - Icon identifier from react-icons

### Data Model: Footer Content

**Interface**: `FooterContent`
- `leftSection`: Object with:
  - `name`: string - Display name ("Bilal Khan")
  - `bio`: string - Professional paragraph
- `middleSection`: NavMenu (same links as navbar)
- `rightSection`: SocialLink[]
- `copyrightText`: string - Copyright notice ("© 2026 Muhammad Bilal Khan. All rights reserved.")

### Component Contract: Navbar Component

**Props Interface**: `NavbarProps`
- `navData`: NavMenu - Navigation data to display
- `themeToggle`: function - Function to toggle theme (optional, can consume from context)

**Expected Behavior**:
- Displays logo/name prominently at the start
- Shows navigation links horizontally on desktop
- Shows hamburger menu on mobile screens
- Includes theme toggle button
- Applies hover animations to interactive elements
- Responds to theme changes
- Maintains responsive layout across all device sizes

### Component Contract: Skills Component

**Props Interface**: `SkillsProps`
- `skillsData`: SkillCategory[] - Organized skills data to display

**Expected Behavior**:
- Displays four skill categories in organized layout
- Shows each skill with icon, name, and percentage
- Renders progress bars that animate when scrolled into view
- Uses card-based responsive layout
- Applies hover animations to interactive elements
- Responds to theme changes

### Component Contract: Footer Component

**Props Interface**: `FooterProps`
- `footerData`: FooterContent - Footer content to display

**Expected Behavior**:
- Displays three-column layout (left, middle, right sections)
- Shows professional info in left section
- Shows quick links in middle section
- Shows social links with icons in right section
- Shows copyright text at the bottom
- Applies hover animations to interactive elements
- Responds to theme changes
- Maintains responsive layout across all device sizes

## Phase 2: Implementation Approach

### Step 1: Set Up Component Structures
1. Create `src/components/Navbar/Navbar.tsx`
2. Create `src/components/Skills/Skills.tsx`
3. Create `src/components/Footer/Footer.tsx`
4. Define TypeScript interfaces for props and data structures
5. Set up basic component skeletons with static content

### Step 2: Implement Responsive Navigation
1. Create mobile menu state and toggle function
2. Implement hamburger menu icon and animation
3. Add responsive breakpoints for mobile/desktop views
4. Integrate theme toggle functionality

### Step 3: Implement Skills Section
1. Create data structure for skills with categories
2. Implement progress bar component with animation
3. Use Intersection Observer for scroll-triggered animations
4. Create card-based layout for skills

### Step 4: Implement Footer
1. Create three-column layout structure
2. Implement social media links with icons
3. Add copyright text and professional information
4. Ensure responsive behavior for smaller screens

### Step 5: Add Animations and Styling
1. Apply hover animations to interactive elements
2. Add Framer Motion animations where appropriate
3. Apply Tailwind CSS classes for styling
4. Ensure theme consistency across components

### Step 6: Accessibility and Final Touches
1. Add proper ARIA labels and attributes
2. Ensure keyboard navigation support
3. Verify screen reader compatibility
4. Test responsive behavior across devices

## Success Metrics

- All navigation links function correctly
- Mobile hamburger menu opens/closes properly
- Theme toggle works consistently across all components
- Skills progress bars animate when scrolled into view
- All social media links function correctly
- Components render properly in both light and dark themes
- Components are responsive across mobile, tablet, and desktop
- All components meet WCAG accessibility standards