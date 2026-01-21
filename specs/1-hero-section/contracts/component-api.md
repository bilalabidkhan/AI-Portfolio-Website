# Component Contract: Hero Section

## Overview
This document defines the API contract for the Hero section component in Muhammad Bilal Khan's portfolio.

## Component Details
- **Name**: Hero
- **Location**: `src/components/hero.tsx`
- **Type**: React Functional Component
- **Language**: TypeScript

## Props Interface

### HeroProps
```typescript
interface HeroProps {
  /**
   * The content to be displayed in the hero section
   */
  heroData: {
    /**
     * The name to be displayed prominently in the hero section
     * @example "Muhammad Bilal Khan"
     */
    name: string;

    /**
     * Array of role texts that will be animated with typewriter effect
     * @example ["Frontend Developer", "AI Engineer", "Web Developer"]
     */
    roleTexts: string[];

    /**
     * Biography text (2-3 lines) about the person
     * @example "Passionate frontend developer with expertise in creating engaging user experiences..."
     */
    bio: string;

    /**
     * Array of call-to-action buttons to be displayed
     */
    ctaButtons: Array<{
      /**
       * Text to display on the button
       * @example "Contact Me"
       */
      text: string;

      /**
       * Link destination for the button
       * @example "/contact" or "mailto:email@example.com"
       */
      link: string;

      /**
       * Optional icon from react-icons
       * @example "FaEnvelope" (for Font Awesome envelope icon)
       */
      icon?: string;

      /**
       * Visual style variant for the button
       * @default "primary"
       */
      variant?: 'primary' | 'secondary';
    }>;
  };

  /**
   * Optional additional CSS classes to apply to the main container
   * @example "mt-8 mb-12"
   */
  className?: string;
}
```

## Component Behavior

### Rendering Sequence
1. Render the name prominently at the top of the section
2. Render the animated role text below the name
3. Render the bio text below the role text
4. Render the CTA buttons below the bio text
5. Apply theme-appropriate styling based on global theme context

### Animation Behavior
- The role text animates with a typewriter effect
- Cycles through each text in the `roleTexts` array
- Each text is typed character by character
- After completing a text, erases it character by character before moving to the next
- Continuous loop through all provided role texts

### Responsive Behavior
- On mobile devices (screen width < 768px):
  - Stacked vertical layout
  - Appropriate font sizes and spacing
  - Buttons stack vertically if more than one
- On tablet devices (768px ≤ screen width < 1024px):
  - Adjusted layout for medium screens
  - Balanced font sizes and spacing
  - Buttons may be side by side depending on count
- On desktop devices (screen width ≥ 1024px):
  - Full-width layout with optimal spacing
  - Larger font sizes for headings
  - Buttons side by side

### Theme Behavior
- Respects the global theme context
- Applies appropriate color schemes for light/dark modes
- Maintains proper color contrast ratios in both themes
- Smooth transitions when theme changes

## Events and Callbacks

### onClick Events
- Each CTA button triggers navigation to its respective link
- Links with `mailto:` protocol open the default email client
- Links with file extensions trigger downloads
- External links open in new tabs/windows

## Expected States

### Loading State
- Component mounts with initial content
- Animation begins after component is fully rendered
- Initial state shows first role text in the array

### Active State
- Name displayed prominently
- Role text animating with typewriter effect
- Bio text visible
- CTA buttons interactive and styled appropriately
- Responsive layout applied based on screen size
- Theme-appropriate colors applied

### Error States
- If `heroData` is not provided, component should gracefully handle the error
- If roleTexts array is empty, no animation occurs but other content still displays
- If CTA buttons are not provided, no buttons are rendered but other content still displays

## Dependencies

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
- Proper heading hierarchy (h1 for name, h2 for role if appropriate)
- Button roles for CTA elements
- Appropriate landmark roles
- Reduced motion support via `prefers-reduced-motion` media query

### Keyboard Navigation
- All interactive elements (buttons) are keyboard accessible
- Logical tab order following visual sequence
- Visible focus indicators

### Screen Reader Compatibility
- Proper semantic markup
- Descriptive text for icons
- Landmark regions defined

## Performance Requirements

### Animation Performance
- Maintain 60fps for typewriter animation
- Animation should not cause layout thrashing
- Efficient re-rendering during animation

### Bundle Size
- Component should not significantly impact bundle size
- Tree-shaking friendly imports from dependencies
- Minimal external dependencies

## Testing Considerations

### Unit Tests
- Test prop validation and rendering
- Test animation state changes
- Test responsive behavior simulation
- Test theme context integration

### Integration Tests
- Test with real theme context
- Test with real router for navigation
- Test with various screen sizes

### Accessibility Tests
- Test with automated accessibility tools
- Verify keyboard navigation
- Test with screen readers