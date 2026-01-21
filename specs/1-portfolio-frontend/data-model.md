# Data Model: Full-Stack Developer Portfolio

**Feature**: 1-portfolio-frontend
**Date**: 2026-01-05

## Overview

This document defines the data structures for the portfolio website based on the key entities identified in the feature specification.

## Developer Profile

### Entity: DeveloperProfile
- **name** (string): Developer's full name
- **role** (string): Professional role/title
- **profileImage** (string): Path to profile image
- **bio** (string): Professional background and experience
- **contactInfo** (ContactInfo): Contact information object

### Validation Rules
- name: Required, non-empty
- role: Required, non-empty
- profileImage: Required, valid image path
- bio: Required, minimum 50 characters

## Skills

### Entity: Skills
- **frontend** (Skill[]): Array of frontend skills
- **ai** (Skill[]): Array of AI-related skills
- **tools** (Skill[]): Array of tools skills

### Entity: Skill
- **name** (string): Skill name
- **proficiency** (string): Proficiency level (e.g., "Expert", "Intermediate", "Beginner")
- **icon** (string): Optional icon identifier

### Validation Rules
- Each category (frontend, ai, tools) must have at least one skill
- Skill names must be unique within each category

## Projects

### Entity: Project
- **id** (string): Unique identifier
- **title** (string): Project title
- **description** (string): Project description
- **techStack** (string[]): Technologies used
- **demoLink** (string): Demo/live link
- **githubLink** (string): GitHub repository link (optional)
- **thumbnail** (string): Path to project thumbnail

### Validation Rules
- Must have at least 3 projects (as per spec)
- title: Required, non-empty
- description: Required, minimum 50 characters
- techStack: Required, at least 1 technology
- demoLink: Required, valid URL format

## Contact Information

### Entity: ContactInfo
- **email** (string): Email address
- **phone** (string): Phone number (optional)
- **linkedin** (string): LinkedIn profile URL (optional)
- **github** (string): GitHub profile URL (optional)
- **twitter** (string): Twitter profile URL (optional)

### Entity: ContactFormData
- **name** (string): User's name
- **email** (string): User's email
- **subject** (string): Message subject
- **message** (string): Message content

### Validation Rules
- email: Required, valid email format
- name: Required, non-empty
- message: Required, minimum 10 characters

## State Transitions

### Form State Management
- **Initial State**: Form fields are empty, submit button enabled
- **Submitting State**: Submit button disabled, loading indicator shown
- **Success State**: Success message displayed, form cleared
- **Error State**: Error message displayed, form remains filled

## Relationships

- DeveloperProfile contains Skills and ContactInfo
- DeveloperProfile has multiple Projects
- Each Project has multiple technologies in techStack