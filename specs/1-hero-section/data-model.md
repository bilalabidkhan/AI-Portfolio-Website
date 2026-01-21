# Data Model: Hero Section Content

## Overview
This document defines the data structures and models required for the hero section component of Muhammad Bilal Khan's portfolio.

## Main Entity: HeroContent

### Definition
The `HeroContent` entity represents all the content displayed in the hero section.

### Properties
- **name** (string)
  - Required: Yes
  - Description: The full name to be displayed prominently in the hero section
  - Example: "Muhammad Bilal Khan"
  - Constraints: Should be 1-3 words for optimal display

- **roleTexts** (string[])
  - Required: Yes
  - Description: Array of role descriptions that will be cycled through with typewriter animation
  - Example: ["Frontend Developer", "AI Engineer", "Web Developer"]
  - Constraints: Should contain 2-4 roles for optimal animation experience

- **bio** (string)
  - Required: Yes
  - Description: 2-3 line biography describing the individual
  - Example: "Passionate frontend developer with expertise in creating engaging user experiences and implementing AI-driven solutions."
  - Constraints: Should be 20-80 words for optimal display

- **ctaButtons** (CTAButton[])
  - Required: Yes
  - Description: Array of call-to-action buttons to be displayed
  - See CTAButton entity below

## Sub-Entity: CTAButton

### Definition
The `CTAButton` entity represents a call-to-action button in the hero section.

### Properties
- **text** (string)
  - Required: Yes
  - Description: Text to be displayed on the button
  - Example: "Contact Me", "Download Resume"
  - Constraints: Should be 1-3 words for optimal display

- **link** (string)
  - Required: Yes
  - Description: URL or action to be performed when the button is clicked
  - Example: "/contact", "mailto:m.bilal.khan@example.com", "/resume.pdf"
  - Constraints: Should be a valid URL or mailto link

- **icon** (string, optional)
  - Required: No
  - Description: Optional icon identifier to be displayed alongside the text
  - Example: "FaEnvelope", "FaDownload"
  - Constraints: Should correspond to a valid react-icons identifier

- **variant** ('primary' | 'secondary')
  - Required: No
  - Default: 'primary'
  - Description: Visual style variant for the button
  - Constraints: Only accepts 'primary' or 'secondary' values

## Sub-Entity: ThemeState

### Definition
The `ThemeState` entity represents the current theme and theme-related functions.

### Properties
- **currentTheme** ('light' | 'dark')
  - Required: Yes
  - Description: Current theme applied to the application
  - Constraints: Only accepts 'light' or 'dark' values

- **toggleTheme** (function)
  - Required: Yes
  - Description: Function to toggle between light and dark themes
  - Parameters: None
  - Return: None

## Relationships

The `HeroContent` entity contains:
- One name property
- One or more roleTexts
- One bio property
- One or more CTAButton entities in the ctaButtons array

## State Transitions

### Role Animation State
- Initial: No role text displayed
- Active: Cycling through roleTexts array with typewriter effect
- Transitions: From one role to the next in the array with erase and type sequence

### Theme State
- Light: CSS variables configured for light theme
- Dark: CSS variables configured for dark theme
- Transition: Smooth color transition when toggleTheme is called

## Validation Rules

1. **Name Validation**: Name must be provided and not exceed 50 characters
2. **Role Texts Validation**: Must have at least 1 role text and no more than 5
3. **Bio Validation**: Bio must be provided and be between 20 and 200 words
4. **CTA Buttons Validation**: Must have at least 1 CTA button and no more than 3
5. **Theme Validation**: Theme must be either 'light' or 'dark'

## Sample Data

```json
{
  "name": "Muhammad Bilal Khan",
  "roleTexts": [
    "Frontend Developer",
    "AI Engineer",
    "Web Developer"
  ],
  "bio": "Passionate frontend developer with expertise in creating engaging user experiences and implementing AI-driven solutions. Committed to writing clean, efficient code and staying updated with the latest technologies.",
  "ctaButtons": [
    {
      "text": "Contact Me",
      "link": "/contact",
      "icon": "FaEnvelope",
      "variant": "primary"
    },
    {
      "text": "Download Resume",
      "link": "/resume.pdf",
      "icon": "FaDownload",
      "variant": "secondary"
    }
  ]
}
```