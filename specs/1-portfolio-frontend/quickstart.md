# Quickstart Guide: Full-Stack Developer Portfolio

**Feature**: 1-portfolio-frontend
**Date**: 2026-01-05

## Getting Started

This guide provides instructions to quickly set up and run the portfolio project locally.

### Prerequisites

- Node.js (version 18.x or higher)
- npm or yarn package manager
- Git

### Setup Instructions

1. **Clone the repository** (if applicable):
   ```bash
   git clone <repository-url>
   cd <project-directory>
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Environment Configuration**:
   Create a `.env.local` file in the root directory with the following:
   ```env
   # Contact form API endpoint (if using external service)
   CONTACT_API_ENDPOINT=<your-contact-api-endpoint>

   # Analytics (optional)
   NEXT_PUBLIC_GA_ID=<your-google-analytics-id>
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**:
   Visit `http://localhost:3000` to see the portfolio in action.

### Project Structure

```
src/
├── app/                 # Next.js App Router pages
├── components/          # Reusable UI components
│   ├── Header/
│   ├── Hero/
│   ├── About/
│   ├── Skills/
│   ├── Projects/
│   ├── Contact/
│   └── Footer/
├── lib/                 # Utility functions
├── public/              # Static assets
└── types/               # TypeScript definitions
```

### Key Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run linter
- `npm run test` - Run tests (if implemented)

### Configuration

The portfolio uses Tailwind CSS for styling. Configuration can be found in:
- `tailwind.config.js` - Tailwind configuration
- `src/app/globals.css` - Global styles

### Adding Projects

To add projects to your portfolio:

1. Update the projects data file (likely in `src/lib/projects.ts` or similar)
2. Each project should have:
   - title
   - description (minimum 50 characters)
   - techStack (array of technologies)
   - demoLink (valid URL)
   - thumbnail (image path)

### Updating Content

Content for different sections can be updated by modifying:
- Header/Footer: Update component props or data files
- Hero: Update developer profile data
- About: Update bio in developer profile
- Skills: Update skills data file
- Projects: Update projects data file
- Contact: Update contact information

### Environment Variables

- `CONTACT_API_ENDPOINT` - API endpoint for contact form submissions
- `NEXT_PUBLIC_GA_ID` - Google Analytics tracking ID (optional)

### Deployment

The portfolio is designed for deployment on Vercel:
1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect the Next.js project
3. Set environment variables in Vercel dashboard
4. Deploy!

For other platforms, ensure Node.js 18+ is available and run:
```bash
npm run build
npm run start
```

### Troubleshooting

- **Page not loading**: Ensure all dependencies are installed with `npm install`
- **Styling issues**: Verify Tailwind is properly configured and CSS is imported
- **Contact form not working**: Check environment variables and API endpoint configuration
- **Images not loading**: Verify image paths are correct in public/ directory