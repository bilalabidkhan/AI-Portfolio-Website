# Data Model: Navbar, Skills & Footer Content

## Overview
This document defines the data structures and models required for the navbar, skills, and footer components of Muhammad Bilal Khan's portfolio.

## Main Entity: NavMenu

### Definition
The `NavMenu` entity represents the navigation menu structure.

### Properties
- **logoText** (string)
  - Required: Yes
  - Description: Text to display as the logo in the navigation bar
  - Example: "Muhammad Bilal Khan"
  - Constraints: Should be 1-3 words for optimal display

- **navLinks** (NavLink[])
  - Required: Yes
  - Description: Array of navigation links to be displayed
  - See NavLink entity below

## Sub-Entity: NavLink

### Definition
The `NavLink` entity represents a single navigation link.

### Properties
- **name** (string)
  - Required: Yes
  - Description: Text to display for the navigation link
  - Example: "Home", "About", "Skills"
  - Constraints: Should be 1-2 words for optimal display

- **href** (string)
  - Required: Yes
  - Description: URL path for the navigation link
  - Example: "/", "/about", "/skills"
  - Constraints: Should be a valid relative path

- **icon** (string, optional)
  - Required: No
  - Description: Optional icon identifier for mobile menu
  - Example: "FaHome", "FaUser"
  - Constraints: Should correspond to a valid react-icons identifier

## Main Entity: SkillCategory

### Definition
The `SkillCategory` entity represents a group of related skills.

### Properties
- **name** ("Frontend" | "Backend" | "Tools" | "AI Developer Skills")
  - Required: Yes
  - Description: Name of the skill category
  - Example: "Frontend", "Backend"
  - Constraints: Must be one of the four predefined categories

- **skills** (SkillItem[])
  - Required: Yes
  - Description: Array of skills in this category
  - See SkillItem entity below

## Sub-Entity: SkillItem

### Definition
The `SkillItem` entity represents an individual skill with its details.

### Properties
- **name** (string)
  - Required: Yes
  - Description: Name of the skill
  - Example: "JavaScript", "React", "Node.js"
  - Constraints: Should be a recognized technology or skill name

- **percentage** (number)
  - Required: Yes
  - Description: Proficiency percentage for the skill
  - Example: 90, 85, 70
  - Constraints: Must be between 0 and 100

- **icon** (string)
  - Required: Yes
  - Description: Icon identifier from react-icons
  - Example: "FaReact", "FaJs", "FaNodeJs"
  - Constraints: Should correspond to a valid react-icons identifier

- **category** ("frontend" | "backend" | "tools" | "ai")
  - Required: Yes
  - Description: Category classification for the skill
  - Example: "frontend", "backend"
  - Constraints: Must match the parent category or be one of the four types

## Main Entity: SocialLink

### Definition
The `SocialLink` entity represents a social media link.

### Properties
- **platform** ("facebook" | "instagram" | "linkedin" | "github" | "gmail")
  - Required: Yes
  - Description: Social media platform identifier
  - Example: "github", "linkedin"
  - Constraints: Must be one of the five predefined platforms

- **url** (string)
  - Required: Yes
  - Description: Full URL to the social media profile
  - Example: "https://github.com/username", "mailto:user@example.com"
  - Constraints: Must be a valid URL or mailto link

- **icon** (string)
  - Required: Yes
  - Description: Icon identifier from react-icons
  - Example: "FaGithub", "FaLinkedin", "FaEnvelope"
  - Constraints: Should correspond to a valid react-icons identifier

## Main Entity: FooterContent

### Definition
The `FooterContent` entity represents all content displayed in the footer section.

### Properties
- **leftSection** (FooterLeftSection)
  - Required: Yes
  - Description: Content for the left section of the footer
  - See FooterLeftSection entity below

- **middleSection** (NavMenu)
  - Required: Yes
  - Description: Content for the middle section of the footer (quick links)
  - Reference: Same structure as NavMenu entity

- **rightSection** (SocialLink[])
  - Required: Yes
  - Description: Content for the right section of the footer (social links)
  - Array of SocialLink entities

- **copyrightText** (string)
  - Required: Yes
  - Description: Copyright text to display in the footer
  - Example: "© 2026 Muhammad Bilal Khan. All rights reserved."
  - Constraints: Should be a copyright notice with the current year

## Sub-Entity: FooterLeftSection

### Definition
The `FooterLeftSection` entity represents content for the left section of the footer.

### Properties
- **name** (string)
  - Required: Yes
  - Description: Name to display in the footer
  - Example: "Bilal Khan"
  - Constraints: Should be 1-3 words for optimal display

- **bio** (string)
  - Required: Yes
  - Description: Professional paragraph about the person
  - Example: "Passionate developer with expertise in modern web technologies and AI solutions."
  - Constraints: Should be 1-3 sentences for optimal display

## Relationships

The `NavMenu` entity contains:
- One logoText property
- One or more NavLink entities in the navLinks array

The `SkillCategory` entity contains:
- One name property
- One or more SkillItem entities in the skills array

The `FooterContent` entity contains:
- One FooterLeftSection entity
- One NavMenu entity for middle section
- One or more SocialLink entities in the rightSection array
- One copyrightText property

## State Transitions

### Mobile Menu State
- Closed: Hamburger menu is displayed, navigation links are hidden
- Open: Hamburger menu transforms to close icon, navigation links are displayed

### Theme State
- Light: CSS variables configured for light theme
- Dark: CSS variables configured for dark theme
- Transition: Smooth color transition when theme changes

### Progress Bar Animation State
- Hidden: Progress bar is at 0% width before scrolling into view
- Animating: Progress bar animates from 0% to the specified percentage when in view
- Complete: Progress bar remains at the specified percentage after animation

## Validation Rules

1. **Logo Text Validation**: Must be provided and not exceed 50 characters
2. **Navigation Links Validation**: Must have at least 1 link and no more than 10
3. **Skill Percentage Validation**: Must be between 0 and 100
4. **Social Links Validation**: Must have at least 1 link and no more than 10
5. **Copyright Year Validation**: Should reflect the current year
6. **Category Validation**: Skills must belong to one of the predefined categories

## Sample Data

```json
{
  "navMenu": {
    "logoText": "Muhammad Bilal Khan",
    "navLinks": [
      { "name": "Home", "href": "/", "icon": "FaHome" },
      { "name": "About", "href": "/about", "icon": "FaUser" },
      { "name": "Skills", "href": "/skills", "icon": "FaCode" },
      { "name": "Projects", "href": "/projects", "icon": "FaProjectDiagram" },
      { "name": "Education", "href": "/education", "icon": "FaGraduationCap" },
      { "name": "Contact", "href": "/contact", "icon": "FaEnvelope" }
    ]
  },
  "skillsData": [
    {
      "name": "Frontend",
      "skills": [
        {
          "name": "JavaScript",
          "percentage": 90,
          "icon": "FaJs",
          "category": "frontend"
        },
        {
          "name": "React",
          "percentage": 85,
          "icon": "FaReact",
          "category": "frontend"
        }
      ]
    }
  ],
  "footerContent": {
    "leftSection": {
      "name": "Bilal Khan",
      "bio": "Passionate developer with expertise in modern web technologies and AI solutions."
    },
    "middleSection": {
      "logoText": "Muhammad Bilal Khan",
      "navLinks": [
        { "name": "Home", "href": "/" },
        { "name": "About", "href": "/about" },
        { "name": "Skills", "href": "/skills" }
      ]
    },
    "rightSection": [
      {
        "platform": "github",
        "url": "https://github.com/username",
        "icon": "FaGithub"
      },
      {
        "platform": "linkedin",
        "url": "https://linkedin.com/in/username",
        "icon": "FaLinkedin"
      }
    ],
    "copyrightText": "© 2026 Muhammad Bilal Khan. All rights reserved."
  }
}
```