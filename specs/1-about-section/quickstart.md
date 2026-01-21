# Quickstart Guide: About Section Development

## Overview
This guide provides a quick reference for setting up and developing the About Section feature of the portfolio website.

## Prerequisites
- Node.js 18+ installed
- Yarn or npm package manager
- Basic knowledge of Next.js, TypeScript, and Tailwind CSS

## Setup Instructions

### 1. Install Dependencies
```bash
npm install react-icons
```

### 2. Create Directory Structure
```bash
mkdir -p src/components/sections
mkdir -p src/types
```

### 3. Create Type Definitions
Create `src/types/about.ts` with the interfaces defined in the data model.

### 4. Component Files to Create
- `src/components/sections/AboutSection.tsx` - Main component
- `src/components/sections/EducationTimeline.tsx` - Timeline container
- `src/components/sections/EducationEntry.tsx` - Individual entry component
- `src/components/sections/ProfessionalContent.tsx` - Content component

## Development Workflow

### 1. Start Development Server
```bash
npm run dev
```

### 2. Component Development Order
1. Begin with type definitions (`src/types/about.ts`)
2. Create the ProfessionalContent component
3. Create the EducationEntry component
4. Create the EducationTimeline component
5. Integrate everything in AboutSection component

### 3. Testing Commands
```bash
# Run unit tests
npm test

# Run linting
npm run lint

# Check TypeScript compilation
npm run type-check
```

## Key Configuration

### Tailwind CSS
Ensure your `tailwind.config.js` includes dark mode configuration:
```javascript
module.exports = {
  darkMode: 'class', // or 'media' depending on preference
  // ...other config
}
```

### Responsive Breakpoints
- Use `md:` for tablet and desktop layouts (columns)
- Use default/mobile-first for stacked mobile layout

## Testing Checklist

### Visual Tests
- [ ] Two-column layout appears correctly on desktop
- [ ] Columns stack vertically on mobile
- [ ] Dark/light mode toggles work properly
- [ ] Hover animations are smooth
- [ ] All icons display correctly
- [ ] Text is readable in both themes

### Functional Tests
- [ ] Professional content displays as specified
- [ ] Education timeline shows all entries (Matriculation, Intermediate, GIAIC)
- [ ] Status indicators (completed/in-progress) work correctly
- [ ] Years display in correct format
- [ ] All interactive elements are keyboard accessible

### Performance Tests
- [ ] Component loads quickly (< 2 seconds)
- [ ] Animations are smooth (60fps)
- [ ] No console errors during rendering

## Common Issues & Solutions

### Issue: Dark mode not working
**Solution**: Verify that your root layout includes the `dark` class management and that Tailwind is configured for dark mode.

### Issue: Responsive layout not switching
**Solution**: Check that Tailwind's responsive classes are correctly applied and that there are no CSS conflicts.

### Issue: Icons not displaying
**Solution**: Verify that react-icons is properly installed and imported, and that the icon names match the react-icons library.

## File Locations

### Components
- `src/components/sections/AboutSection.tsx` - Main about section component
- `src/components/sections/EducationTimeline.tsx` - Timeline component
- `src/components/sections/EducationEntry.tsx` - Individual entry component
- `src/components/sections/ProfessionalContent.tsx` - Professional content component

### Types
- `src/types/about.ts` - Type definitions for about section

### Pages
- `src/app/about/page.tsx` - About page (if standalone) or integrated into home page