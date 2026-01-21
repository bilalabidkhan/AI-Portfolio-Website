# Quickstart Guide: Projects and Contact Section

**Feature**: Projects and Contact Section
**Date**: 2026-01-20

## Overview

This guide provides step-by-step instructions for implementing the projects and contact sections of the portfolio website.

## Prerequisites

1. Node.js and npm installed
2. Next.js project set up with TypeScript
3. Tailwind CSS configured
4. Git repository initialized

## Installation

### Install Dependencies

```bash
npm install react-icons next-themes
```

If using yarn:
```bash
yarn add react-icons next-themes
```

### Verify Existing Dependencies

Ensure your project already has:
- Next.js (v14 or higher)
- React (v18 or higher)
- TypeScript
- Tailwind CSS

## Setup Steps

### 1. Configure Theme Provider (if not already done)

Add the ThemeProvider to your app's root layout (typically `app/layout.tsx`):

```tsx
import { ThemeProvider } from 'next-themes';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <body className="bg-white dark:bg-gray-900">{children}</body>
      </ThemeProvider>
    </html>
  );
}
```

### 2. Create Component Files

Create the following files:

1. `src/components/projects.tsx` - For the projects section
2. `src/components/contact.tsx` - For the contact section

### 3. Implement the Projects Component

Create the projects component with:
- Responsive grid layout
- Project card components
- Hover animations
- Dark/light mode support

### 4. Implement the Contact Component

Create the contact component with:
- Two-column layout (left: contact info, right: form)
- Form with validation
- Social links display
- Dark/light mode support

## Sample Implementation Structure

### Projects Component Structure

```tsx
// src/components/projects.tsx
'use client';

import { useState } from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

interface ProjectCard {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  features: string[];
  demoUrl?: string;
}

export default function Projects({ projects }: { projects: ProjectCard[] }) {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  return (
    <section className="py-16 px-4 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 dark:text-white">Projects</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 transform ${
                hoveredProject === project.id ? 'scale-105 shadow-xl' : ''
              } dark:bg-gray-800`}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Project card content */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

### Contact Component Structure

```tsx
// src/components/contact.tsx
'use client';

import { useState } from 'react';

interface ContactInfo {
  professionalInfo: string;
  email: string;
  phone?: string;
  location: string;
  socialLinks: SocialLink[];
}

interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export default function Contact({ contactInfo }: { contactInfo: ContactInfo }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission (UI-only implementation)
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitMessage('Thank you for your message!');
      setFormData({ name: '', email: '', message: '' });
    }, 1000);
  };

  return (
    <section className="py-16 px-4 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 dark:text-white">Contact</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact info column */}
          <div className="dark:text-white">
            <h3 className="text-xl font-semibold mb-4">Get in Touch</h3>
            <p className="mb-6">{contactInfo.professionalInfo}</p>

            <div className="space-y-4">
              <p><strong>Email:</strong> {contactInfo.email}</p>
              {contactInfo.phone && <p><strong>Phone:</strong> {contactInfo.phone}</p>}
              <p><strong>Location:</strong> {contactInfo.location}</p>
            </div>

            {/* Social links */}
          </div>

          {/* Contact form column */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Form fields */}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
```

## Testing Your Implementation

### Test-First Approach (Constitution III - NON-NEGOTIABLE)

Following the Test-First principle from the constitution, you must write tests before implementing functionality:

1. Create test files before writing component code
2. Write tests that define expected behavior
3. Run tests to confirm they fail initially
4. Implement the component to make tests pass
5. Refactor as needed while keeping tests passing

### Component Testing

1. Verify responsive behavior on different screen sizes
2. Test theme switching (light/dark mode)
3. Test hover animations on project cards
4. Test form validation and submission
5. Verify accessibility features

### Automated Testing

Create test files alongside your components following the test-first approach:

- `src/components/projects.test.tsx` (write this first!)
- `src/components/contact.test.tsx` (write this first!)

Example test structure for projects component:

```tsx
// src/components/projects.test.tsx
import { render, screen } from '@testing-library/react';
import Projects from './projects';

describe('Projects Component', () => {
  it('renders project cards with title and description', () => {
    // Write test first that expects specific behavior
    // Then implement the component to satisfy the test
  });

  it('displays tech stack information for each project', () => {
    // Test that tech stack is displayed correctly
  });

  // Additional tests...
});
```

## Troubleshooting

### Common Issues

1. **Theme not applying**: Ensure ThemeProvider is wrapped around the entire app
2. **Icons not displaying**: Verify react-icons import statements
3. **Responsive layout broken**: Check Tailwind CSS configuration
4. **Animations janky**: Optimize CSS transitions for performance

### Debugging Tips

1. Use browser dev tools to inspect DOM structure
2. Check console for JavaScript errors
3. Verify all props are being passed correctly
4. Test on multiple browsers for compatibility

## Next Steps

1. Implement the components with your specific styling
2. Add mock data for projects and contact information
3. Write comprehensive tests
4. Integrate with the main page layouts
5. Optimize for performance and accessibility