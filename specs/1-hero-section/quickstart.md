# Quickstart Guide: Hero Section Component

## Overview
This guide provides a quick introduction to implementing and using the hero section component for Muhammad Bilal Khan's portfolio.

## Prerequisites
- Node.js and npm/yarn installed
- Next.js project set up (per constitution requirements)
- Tailwind CSS configured in the project
- TypeScript configured in the project

## Installation

### 1. Install Dependencies
```bash
npm install framer-motion react-icons
# or
yarn add framer-motion react-icons
```

### 2. Verify Existing Dependencies
Ensure these dependencies are already installed in your project:
- react
- react-dom
- typescript
- tailwindcss

## Component Setup

### 1. Create the Component File
Create the file at `src/components/hero.tsx` with the basic structure.

### 2. Basic Usage
```tsx
import Hero from '@/components/hero';

const HomePage = () => {
  const heroData = {
    name: "Muhammad Bilal Khan",
    roleTexts: ["Frontend Developer", "AI Engineer", "Web Developer"],
    bio: "Passionate frontend developer with expertise in creating engaging user experiences...",
    ctaButtons: [
      { text: "Contact Me", link: "/contact", variant: "primary" },
      { text: "Download Resume", link: "/resume.pdf", variant: "secondary" }
    ]
  };

  return (
    <div className="container mx-auto">
      <Hero heroData={heroData} />
    </div>
  );
};

export default HomePage;
```

## Key Features

### 1. Typewriter Animation
The role text animates with a typewriter effect, cycling through the provided role texts automatically.

### 2. Responsive Design
The component automatically adapts to different screen sizes:
- Mobile: Single column layout with appropriate spacing
- Tablet: Adjusted layout for medium screens
- Desktop: Full-width layout with optimal spacing

### 3. Theme Support
The component respects the global theme context and adapts its colors accordingly.

### 4. Customizable CTAs
Call-to-action buttons can be customized with different variants and icons.

## Configuration Options

### Hero Props
The component accepts the following props:

- `heroData` (required): Object containing name, roleTexts, bio, and ctaButtons
- `className` (optional): Additional CSS classes to apply to the container

### Role Animation Speed
The animation speed can be adjusted by modifying the interval values in the custom hook.

## Theming

The component integrates with your application's theme system through CSS variables and Tailwind's dark mode support.

## Accessibility Features

- Semantic HTML structure
- Proper ARIA attributes
- Keyboard navigation support
- Screen reader compatibility
- Reduced motion support for users with motion sensitivity

## Development Tips

1. **Testing the Animation**: Verify the typewriter animation works correctly with different lengths of role text
2. **Responsive Testing**: Test the component at various screen sizes
3. **Theme Testing**: Ensure the component looks good in both light and dark themes
4. **Performance**: Monitor the animation performance to ensure smooth 60fps animation

## Troubleshooting

### Animation Issues
If the typewriter animation is not working:
- Verify framer-motion is installed
- Check that the roleTexts array is properly formatted
- Ensure the component is mounted in the DOM

### Responsive Issues
If the component doesn't respond correctly to screen size changes:
- Verify Tailwind CSS is properly configured
- Check that viewport meta tag is included in your HTML

### Theme Issues
If theme switching doesn't work:
- Verify your application has a theme context set up
- Check that CSS variables are properly defined