# Data Model: Projects Section – Portfolio Website (Image Only)

## Entities

### ProjectCard
**Description**: Visual representation of a project containing only an image, with hover effects and responsive sizing

**Fields**:
- `id`: string | number (Required) - Unique identifier for the project card
- `imageSrc`: string (Required) - Path to the project image in public/images
- `altText`: string (Required) - Accessibility description for the image
- `demoUrl`: string (Optional) - URL for demo/play functionality
- `className`: string (Optional) - Additional CSS classes for customization

**Validation Rules**:
- `id` must be unique within the component
- `imageSrc` must point to an existing image file in public/images
- `altText` must be non-empty for accessibility compliance
- `imageSrc` must have a valid image file extension (.jpg, .jpeg, .png, .webp, .gif)

**State Transitions**:
- Default State → Hover State (on mouse enter)
- Hover State → Default State (on mouse leave)

### ProjectGallery
**Description**: Container for multiple ProjectCard components with responsive grid layout

**Fields**:
- `projectCards`: Array<ProjectCard> (Required) - Collection of project cards to display
- `columns`: Object (Optional) - Configuration for responsive columns
  - `sm`: number (Default: 1) - Columns on small screens
  - `md`: number (Default: 2) - Columns on medium screens
  - `lg`: number (Default: 3) - Columns on large screens
- `gap`: string (Optional) - Spacing between cards (Default: "gap-6")

**Validation Rules**:
- `projectCards` array must contain 3-6 items as per requirements
- Each item in `projectCards` must be a valid ProjectCard entity
- Column values must be positive integers

## Relationships
- ProjectGallery contains multiple ProjectCard entities
- Each ProjectCard belongs to one ProjectGallery container

## State Management
- Hover state for individual ProjectCard components
- Responsive layout state managed by CSS media queries through Tailwind classes