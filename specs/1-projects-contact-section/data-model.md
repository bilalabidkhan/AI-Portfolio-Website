# Data Model: Projects and Contact Section

**Feature**: Projects and Contact Section
**Date**: 2026-01-20

## Overview

This document defines the data structures used in the projects and contact sections of the portfolio website.

## Project Card Data Model

### ProjectCard Interface

```typescript
interface ProjectCard {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  features: string[];
  demoUrl?: string;
  imageUrl?: string;
}
```

#### Field Definitions

- **id**: Unique identifier for the project (string)
  - Required: Yes
  - Format: UUID or unique string identifier
  - Validation: Must be unique within the project collection

- **title**: Project title displayed prominently (string)
  - Required: Yes
  - Length: 1-100 characters
  - Validation: Cannot be empty or whitespace only

- **description**: Brief overview of the project (string)
  - Required: Yes
  - Length: 1-200 characters (to fit 1-2 lines)
  - Validation: Cannot exceed 200 characters

- **techStack**: Technologies used in the project (string[])
  - Required: Yes
  - Format: Array of technology names (e.g., ["React", "TypeScript", "Tailwind"])
  - Validation: Must contain at least one technology

- **features**: Key features or accomplishments (string[])
  - Required: Yes
  - Format: Array of feature descriptions
  - Validation: Must contain at least one feature

- **demoUrl**: URL to live demo or repository (string, optional)
  - Required: No
  - Format: Valid URL string
  - Validation: If provided, must be a valid URL format

- **imageUrl**: URL to project image/thumbnail (string, optional)
  - Required: No
  - Format: Valid image URL string
  - Validation: If provided, should point to a valid image resource

## Contact Information Data Model

### ContactInfo Interface

```typescript
interface ContactInfo {
  professionalInfo: string;
  email: string;
  phone?: string;
  location: string;
  socialLinks: SocialLink[];
}
```

#### Field Definitions

- **professionalInfo**: Professional summary or title (string)
  - Required: Yes
  - Length: 1-200 characters
  - Validation: Cannot be empty

- **email**: Contact email address (string)
  - Required: Yes
  - Format: Valid email address
  - Validation: Must pass email format validation

- **phone**: Phone number (string, optional)
  - Required: No
  - Format: International phone format
  - Validation: If provided, should be a valid phone number format

- **location**: Geographic location (string)
  - Required: Yes
  - Length: 1-100 characters
  - Validation: Cannot be empty

- **socialLinks**: Collection of social media/profile links (SocialLink[])
  - Required: Yes
  - Format: Array of SocialLink objects
  - Validation: May be empty if no social links are available

### SocialLink Interface

```typescript
interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
```

#### Field Definitions

- **name**: Name of the social platform/profile (string)
  - Required: Yes
  - Examples: "GitHub", "LinkedIn", "Twitter"
  - Validation: Cannot be empty

- **url**: URL to the social profile (string)
  - Required: Yes
  - Format: Valid URL string
  - Validation: Must be a valid URL format

- **icon**: Icon identifier for react-icons (string)
  - Required: Yes
  - Format: Icon name compatible with react-icons library
  - Validation: Should correspond to a valid icon in the imported icon set

## Contact Form Data Model

### ContactFormData Interface

```typescript
interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
```

#### Field Definitions

- **name**: User's name (string)
  - Required: Yes
  - Length: 1-100 characters
  - Validation: Cannot be empty

- **email**: User's email address (string)
  - Required: Yes
  - Format: Valid email address
  - Validation: Must pass email format validation

- **message**: Message content (string)
  - Required: Yes
  - Length: 1-1000 characters
  - Validation: Cannot be empty

## Validation Rules

### Project Card Validation
- All required fields must be present
- Description must not exceed 200 characters (to maintain 1-2 line display)
- Tech stack and features arrays must each contain at least one item
- URLs (demoUrl, imageUrl) must be valid if provided

### Contact Information Validation
- Email must be in valid format
- Social links array can be empty but must be present
- All required contact fields must be populated

### Form Data Validation
- All fields required for form submission
- Email must be in valid format
- Message must have minimum length (to prevent empty submissions)
- Name must not be empty

## State Transitions

### Form State Transitions
- **Initial State**: All fields empty, submit button enabled
- **Filled State**: Fields contain user input, validation applied in real-time
- **Submitting State**: Submit button disabled during submission
- **Success State**: Confirmation message displayed
- **Error State**: Error message displayed with fields remaining filled

## Relationships

### ProjectCard Relationships
- Each ProjectCard contains multiple tech stack items
- Each ProjectCard contains multiple feature items
- ProjectCard may have an optional relationship to an image resource

### ContactInfo Relationships
- ContactInfo contains multiple SocialLink objects
- ContactInfo is independent of ContactFormData
- SocialLink objects belong to a single ContactInfo object