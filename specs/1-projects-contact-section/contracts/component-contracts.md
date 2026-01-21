# API Contracts: Projects and Contact Section

**Feature**: Projects and Contact Section
**Date**: 2026-01-20

## Overview

This document defines the interface contracts for the projects and contact sections. Since these are UI-only components, the contracts focus on the data interfaces and component APIs rather than server endpoints.

## Component Interfaces

### Projects Component Contract

#### Component Signature
```typescript
ProjectsComponent(props: {
  projects: ProjectCard[];
}): JSX.Element
```

#### Props Contract
- **projects**: Array of ProjectCard objects
  - Type: `ProjectCard[]`
  - Required: Yes
  - Validation: Must contain 3-6 projects (as per feature requirements)
  - Default: Empty array

#### Component Behavior
- Renders a responsive grid of project cards
- Displays hover animations and reveal effects
- Adapts styling based on theme context
- Maintains responsive layout across screen sizes

#### Events/Callbacks
- `onDemoClick`: Triggered when demo button is clicked
  - Parameters: `{ projectId: string, demoUrl: string }`
  - Return: void

### Contact Component Contract

#### Component Signature
```typescript
ContactComponent(props: {
  contactInfo: ContactInfo;
  onSubmit?: (formData: ContactFormData) => void;
}): JSX.Element
```

#### Props Contract
- **contactInfo**: Contact information to display
  - Type: `ContactInfo`
  - Required: Yes
  - Validation: Must conform to ContactInfo interface

- **onSubmit**: Optional callback for form submission
  - Type: `(formData: ContactFormData) => void`
  - Required: No
  - Default: Console log for UI-only implementation

#### Component Behavior
- Renders a two-column layout
- Left column displays contact information
- Right column displays contact form
- Adapts styling based on theme context
- Handles form validation and submission

#### Events/Callbacks
- `onSubmit`: Triggered when form is submitted
  - Parameters: `ContactFormData`
  - Return: void
- `onInputChange`: Triggered when form fields change
  - Parameters: `{ field: string, value: string }`
  - Return: void

## Data Interface Contracts

### ProjectCard Interface Contract
See data-model.md for detailed field specifications.

### ContactInfo Interface Contract
See data-model.md for detailed field specifications.

### ContactFormData Interface Contract
See data-model.md for detailed field specifications.

## UI Interaction Contracts

### Form Validation Contract
- Name field: Required, minimum 1 character
- Email field: Required, valid email format
- Message field: Required, minimum 10 characters
- Validation occurs on field blur and form submission

### Theme Adaptation Contract
- Components must respond to theme context changes
- All colors must adapt to light/dark mode
- No hardcoded colors outside of theme system

### Responsive Behavior Contract
- Projects grid: Single column on mobile, multi-column on desktop
- Contact section: Two-column on desktop, single column on mobile
- All elements maintain readability across screen sizes

## Error Handling Contracts

### Form Error States
- Invalid fields display error messages
- Form submission disabled when validation fails
- Error messages are clear and actionable

### Data Loading States
- Components handle empty data gracefully
- Loading states are displayed during data fetching (if applicable)
- Error states are displayed if data fails to load

## Accessibility Contracts

### Keyboard Navigation
- All interactive elements accessible via keyboard
- Logical tab order maintained
- Focus indicators visible

### Screen Reader Support
- Proper ARIA labels for interactive elements
- Semantic HTML structure
- Alternative text for images (where applicable)

## Performance Contracts

### Rendering Performance
- Components render efficiently with reasonable number of items
- Animation frames maintain 60fps
- No blocking operations during rendering

### Bundle Size
- Dependencies kept to minimum necessary
- Tree-shaking utilized where possible
- No unnecessary imports

## Testing Contracts

### Component Testing Requirements
- Unit tests for component rendering
- Integration tests for user interactions
- Snapshot tests for UI consistency
- Accessibility tests