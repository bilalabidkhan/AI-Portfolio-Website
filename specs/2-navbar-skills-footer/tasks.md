# Task List: Navbar, Skills & Footer – Portfolio Website

**Feature**: Navbar, Skills & Footer – Portfolio Website
**Branch**: 2-navbar-skills-footer
**Created**: 2026-01-20
**Status**: Draft

## Implementation Strategy

This implementation follows an incremental approach with the following phases:
- Phase 1: Setup and foundational dependencies
- Phase 2: Foundational components (shared utilities)
- Phase 3: User Story 1 (P1 - Navigation Experience) - MVP
- Phase 4: User Story 2 (P2 - Responsive Navigation)
- Phase 5: User Story 3 (P3 - Skills Showcase)
- Phase 6: User Story 4 (P4 - Theme Control)
- Phase 7: User Story 5 (P5 - Footer Information)
- Phase 8: Polish and cross-cutting concerns

Each phase builds upon the previous one while maintaining independent testability.

## Dependencies

- User Story 2 (Responsive Navigation) depends on User Story 1 (Navigation Experience)
- User Story 4 (Theme Control) shares dependencies with User Story 1 (Navigation Experience)
- User Story 5 (Footer Information) can be developed independently but shares theme dependencies

## Parallel Execution Opportunities

- Tasks T007-T009 can be executed in parallel (component structure setup)
- Tasks T015-T018 can be executed in parallel (individual component implementations)
- Tasks T025-T028 can be executed in parallel (animation implementations)

## Phase 1: Setup

**Goal**: Prepare the development environment and verify required dependencies

- [x] T001 Create src/components/Navbar directory if it doesn't exist
- [x] T002 Create src/components/Skills directory if it doesn't exist
- [x] T003 Create src/components/Footer directory if it doesn't exist
- [x] T004 Verify framer-motion dependency is installed
- [x] T005 Verify react-icons dependency is installed
- [x] T006 Verify TypeScript and Tailwind CSS are properly configured

## Phase 2: Foundational Components

**Goal**: Set up shared components and utilities that will be used across the navbar, skills, and footer

- [x] T007 Define TypeScript interfaces based on data model in src/types/
- [x] T008 Create reusable progress bar component for skills section
- [x] T009 Create reusable theme toggle component
- [x] T010 [P] Create hamburger menu icon component
- [x] T011 [P] Create responsive utility classes for layout

## Phase 3: User Story 1 - Navigation Experience (Priority: P1)

**Goal**: Create the basic navigation bar with logo and links

**Independent Test**: The navigation bar displays Muhammad Bilal Khan's name/logo, contains links to Home, About, Skills, Projects, Education, and Contact, and allows me to navigate between sections. The navigation works independently and provides access to all main sections of the portfolio.

- [x] T012 Create Navbar component interface in TypeScript based on data model
- [x] T013 [P] Create Navbar component file: `src/components/Navbar/Navbar.tsx`
- [x] T014 [P] Define NavbarProps interface with NavMenu type
- [x] T015 [P] Implement basic JSX structure with logo display
- [x] T016 [P] Implement navigation links structure
- [x] T017 [P] Add hover animations to navigation items
- [x] T018 [P] Implement basic styling with Tailwind CSS
- [x] T019 [US1] Create sample nav data for testing
- [x] T020 [US1] Render logo/name prominently at the start of the navbar
- [x] T021 [US1] Render navigation links horizontally on desktop
- [x] T022 [US1] Test that navigation links function correctly

## Phase 4: User Story 2 - Responsive Navigation (Priority: P2)

**Goal**: Implement responsive navigation that transforms into hamburger menu on mobile

**Independent Test**: On mobile screen sizes, the navigation transforms into a hamburger menu that can be opened and closed, revealing the navigation links. The menu works properly on smaller screens.

- [x] T023 [US2] Add mobile menu state and toggle function to Navbar component
- [x] T024 [US2] Implement hamburger menu icon with animation
- [x] T025 [US2] [P] Add responsive breakpoints for mobile view (<768px)
- [x] T026 [US2] [P] Implement mobile menu overlay or slide-out functionality
- [x] T027 [US2] [P] Add proper focus management for accessibility
- [x] T028 [US2] [P] Implement closing menu when clicking outside or on link
- [x] T029 [US2] Test hamburger menu appears on mobile screen sizes
- [x] T030 [US2] Test mobile menu opens and closes properly

## Phase 5: User Story 3 - Skills Showcase (Priority: P3)

**Goal**: Create the skills section with categorized skills and animated progress bars

**Independent Test**: The skills section displays four categories (Frontend, Backend, Tools, AI Developer Skills) with each skill showing an icon, name, and percentage/proficiency indicator. Progress bars animate when scrolled into view.

- [x] T031 [US3] Create Skills component interface in TypeScript based on data model
- [x] T032 [US3] Create Skills component file: `src/components/Skills/Skills.tsx`
- [x] T033 [US3] Define SkillsProps interface with SkillCategory[] type
- [x] T034 [US3] Implement basic JSX structure for skill categories
- [x] T035 [US3] Implement skill cards with icon, name, and percentage
- [x] T036 [US3] Implement progress bar component with animation
- [x] T037 [US3] Create Intersection Observer hook for scroll animations
- [x] T038 [US3] [P] Apply card-based responsive layout with Tailwind
- [x] T039 [US3] [P] Organize skills into four categories (Frontend, Backend, Tools, AI)
- [x] T040 [US3] Test that progress bars animate when scrolled into view
- [x] T041 [US3] Test that all four skill categories display correctly

## Phase 6: User Story 4 - Theme Control (Priority: P4)

**Goal**: Implement theme toggle functionality in the navigation bar

**Independent Test**: The navigation bar contains a theme toggle that switches the entire site between light and dark modes. The theme preference persists across page visits.

- [x] T042 [US4] Integrate theme toggle into Navbar component
- [x] T043 [US4] Connect to existing theme context
- [x] T044 [US4] [P] Implement theme-aware color classes using Tailwind
- [x] T045 [US4] [P] Add dark: prefix classes for dark theme support
- [x] T046 [US4] [P] Ensure proper color contrast in both themes
- [x] T047 [US4] [P] Test theme switching functionality
- [x] T048 [US4] Verify theme preference persists across page visits

## Phase 7: User Story 5 - Footer Information (Priority: P5)

**Goal**: Create the footer with three sections and social media links

**Independent Test**: The footer contains three sections: left (professional information about Bilal Khan), middle (quick links to main sections), and right (social media links). All links function properly and respect the current theme.

- [x] T049 [US5] Create Footer component interface in TypeScript based on data model
- [x] T050 [US5] Create Footer component file: `src/components/Footer/Footer.tsx`
- [x] T051 [US5] Define FooterProps interface with FooterContent type
- [x] T052 [US5] Implement three-column layout structure
- [x] T053 [US5] Implement left section with name and bio
- [x] T054 [US5] Implement middle section with quick links
- [x] T055 [US5] Implement right section with social media links
- [x] T056 [US5] [P] Add social media icons using react-icons
- [x] T057 [US5] [P] Add hover animations to interactive elements
- [x] T058 [US5] [P] Implement responsive behavior for smaller screens
- [x] T059 [US5] [P] Add copyright text at the bottom
- [x] T060 [US5] Test that all three sections display correctly
- [x] T061 [US5] Test that all social media links function properly

## Phase 8: Polish & Cross-Cutting Concerns

**Goal**: Add finishing touches and ensure quality standards

- [x] T062 Add proper ARIA labels and accessibility attributes to all components
- [x] T063 Ensure keyboard navigation support for all interactive elements
- [x] T064 Verify screen reader compatibility
- [x] T065 Add error boundaries and fallback UI if needed
- [x] T066 Optimize components for performance
- [x] T067 Add proper TypeScript types and interfaces
- [x] T068 Verify all functional requirements from spec are met
- [x] T069 Test all acceptance scenarios from user stories
- [x] T070 Run linter and fix any code style issues
- [x] T071 Run accessibility audit and address issues
- [x] T072 Update documentation if needed

## MVP Scope (Phase 3 - User Story 1)

The MVP consists of Phase 3 tasks (T012-T022) which deliver a basic navigation bar with logo and links. This provides the core navigation functionality for the portfolio website.