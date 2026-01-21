'use client'

import ProjectCard from './ProjectCard'

interface ProjectData {
  id: string | number;
  imageSrc: string;
  altText: string;
  demoUrl?: string;
}

interface ProjectsProps {
  projects?: ProjectData[];
  columns?: {
    sm?: number;
    md?: number;
    lg?: number;
  };
  gap?: string;
  className?: string;
}

export default function Projects({
  projects = [
    { id: 1, imageSrc: '/images/figma2.png', altText: 'Project 1', demoUrl: 'https://9th-class-assignment.vercel.app/' },
    { id: 2, imageSrc: '/images/hackaton.png', altText: 'Project 2', demoUrl: 'https://my-hackaton.vercel.app/' },
    { id: 3, imageSrc: '/images/store.png', altText: 'Project 3', demoUrl: 'https://fake-store-sooty.vercel.app/' },
    { id: 4, imageSrc: '/images/rentalcar.png', altText: 'Project 4', demoUrl: 'https://car-website-six-xi.vercel.app/' },
  ],
  columns = { sm: 1, md: 2, lg: 3 },
  gap = 'gap-6',
  className = ''
}: ProjectsProps) {
  return (
    <section
      id="projects"
      className={`py-20 bg-gray-50 dark:bg-gray-900 ${className}`}
      aria-labelledby="projects-heading"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 id="projects-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 dark:text-white">Featured Projects</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div
          className={`grid ${gap}
            grid-cols-1 sm:grid-cols-${columns.sm || 1}
            md:grid-cols-${columns.md || 2}
            lg:grid-cols-${columns.lg || 3}
          `}
          role="list"
          aria-label="List of featured projects"
        >
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              id={project.id}
              imageSrc={project.imageSrc}
              altText={project.altText}
              demoUrl={project.demoUrl}
            />
          ))}
        </div>
      </div>
    </section>
  )
}