'use client'

import Image from 'next/image'
import { useState } from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';

interface ProjectCardProps {
  id: string | number;
  imageSrc: string;
  altText: string;
  demoUrl?: string;
  showDemoIcon?: boolean;
}

export default function ProjectCard({
  id,
  imageSrc,
  altText,
  demoUrl,
  showDemoIcon = true
}: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleDemoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (demoUrl) {
      window.open(demoUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleImageClick = () => {
    if (demoUrl) {
      window.open(demoUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div
      className={`relative overflow-hidden rounded-xl border-2 border-transparent transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 ${
        isHovered
          ? 'shadow-2xl shadow-blue-500/30 scale-105 ring-2 ring-blue-400/50'
          : 'shadow-lg hover:shadow-xl'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      onClick={handleImageClick}
      tabIndex={0}
      role="listitem"
      aria-label={altText}
      style={{ cursor: demoUrl ? 'pointer' : 'default' }}
    >
      <Image
        src={imageSrc}
        alt={altText}
        width={400}
        height={300}
        className={`w-full h-auto object-cover transition-all duration-300 ease-in-out ${
          isHovered ? 'scale-110 brightness-75' : 'scale-100 brightness-100'
        }`}
        onClick={handleImageClick}
      />

      {/* Animated border glow on hover */}
      {isHovered && (
        <div className="absolute inset-0 rounded-xl pointer-events-none z-10 animate-pulse border-2 border-blue-400 shadow-[0_0_15px_5px_rgba(59,130,246,0.5)]"></div>
      )}

      {/* Dark overlay with smooth fade animation */}
      {isHovered && showDemoIcon && (
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/80 flex items-center justify-center opacity-0 transition-opacity duration-300 ease-in-out"
          style={{ animation: 'fadeIn 0.3s forwards' }}
        >
          <button
            onClick={handleDemoClick}
            className="text-white text-4xl opacity-0 transition-all duration-300 ease-in-out transform scale-75 hover:scale-105 hover:text-blue-800"
            style={{ animation: 'scaleIn 0.3s forwards 0.1s' }}
            aria-label={`View demo for ${altText}`}
            tabIndex={0}
          >
            <FaExternalLinkAlt />
          </button>
        </div>
      )}
    </div>
  )
}