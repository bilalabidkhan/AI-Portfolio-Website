'use client'

import { ThemeProvider } from '@/context/theme-context';
import Navbar from '@/components/Navbar/Navbar'
import NewHero from '@/components/hero' // Our new hero component
import About from '@/components/sections/About'
import Skills from '@/components/Skills/Skills'
import Projects from '@/components/Projects/Projects'
import Contact from '@/components/Contact/Contact'
import Footer from '@/components/Footer/Footer'

// Sample data for the new components
const navData = {
  logoText: "Muhammad Bilal Khan",
  navLinks: [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" }
  ]
};

const skillsData = [
  {
    name: "Frontend" as const,
    skills: [
      { name: "JavaScript", percentage: 80, icon: "FaCode", category: "frontend" as const },
      { name: "Next JS", percentage: 90, icon: "FaCode", category: "frontend" as const },
      { name: "TypeScript", percentage: 80, icon: "FaCode", category: "frontend" as const },
      { name: "HTML/CSS", percentage: 95, icon: "FaCode", category: "frontend" as const }
    ]
  },
  {
    name: "Backend" as const,
    skills: [
      { name: "Node.js", percentage: 85, icon: "FaServer", category: "backend" as const },
      { name: "Python", percentage: 75, icon: "FaServer", category: "backend" as const },
      { name: "JWT", percentage: 80, icon: "FaServer", category: "backend" as const },
      { name: "Fast APIs", percentage: 85, icon: "FaServer", category: "backend" as const }
    ]
  },
  {
    name: "Tools" as const,
    skills: [
      { name: "GitHub", percentage: 90, icon: "FaWrench", category: "tools" as const },
      { name: "VS Code", percentage: 80, icon: "FaWrench", category: "tools" as const },
      { name: "Docker", percentage: 65, icon: "FaWrench", category: "tools" as const },
      { name: "Vercel", percentage: 75, icon: "FaWrench", category: "tools" as const }
    ]
  },
  {
    name: "AI Developer Skills" as const,
    skills: [
      { name: "Claude CLI", percentage: 75, icon: "FaRobot", category: "ai" as const },
      { name: "Qwen CLI", percentage: 70, icon: "FaRobot", category: "ai" as const },
      { name: "Gemini", percentage: 65, icon: "FaRobot", category: "ai" as const },
      { name: "Agentic AI", percentage: 60, icon: "FaRobot", category: "ai" as const }
    ]
  }
];

const footerData = {
  leftSection: {
    name: "Bilal Khan",
    bio: "Passionate developer with expertise in modern web technologies and AI solutions."
  },
  middleSection: {
    logoText: "Muhammad Bilal Khan",
    navLinks: [
      { name: "Home", href: "#hero" },
      { name: "About", href: "#about" },
      { name: "Skills", href: "#skills" },
      { name: "Projects", href: "#projects" },
      { name: "Contact", href: "#contact" }
    ]
  },
  rightSection: [
    { platform: "github" as const, url: "https://github.com/username", icon: "FaGithub" },
    { platform: "linkedin" as const, url: "https://linkedin.com/in/username", icon: "FaLinkedin" },
    { platform: "facebook" as const, url: "https://facebook.com/username", icon: "FaFacebook" },
    { platform: "instagram" as const, url: "https://instagram.com/username", icon: "FaInstagram" },
    { platform: "gmail" as const, url: "mailto:username@example.com", icon: "FaEnvelope" }
  ],
  copyrightText: "© 2026 Muhammad Bilal Khan. All rights reserved."
};

// Sample data for the new hero component
const heroData = {
  name: "Muhammad Bilal Khan",
  roleTexts: ["Frontend Developer", "AI Engineer", "Web Developer"],
  bio: "Passionate frontend developer with expertise in creating engaging user experiences and implementing AI-driven solutions. Committed to writing clean, efficient code and staying updated with the latest technologies.",
  ctaButtons: [
    {
      text: "Contact Me",
      link: "#contact",
      icon: "FaEnvelope",
      variant: "primary" as const
    },
    {
      text: "Download Resume",
      link: "/resume.pdf",
      icon: "FaDownload",
      variant: "secondary" as const
    } 
  ]
};

export default function Home() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
        <Navbar navData={navData} />
        <main>
          <NewHero heroData={heroData} />
          <About />
          <Skills skillsData={skillsData} />
          <Projects />
          <Contact />
        </main>
        <Footer footerData={footerData} />
      </div>
    </ThemeProvider>
  )
}