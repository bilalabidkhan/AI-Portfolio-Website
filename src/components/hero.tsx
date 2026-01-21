'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaDownload } from 'react-icons/fa';
import useTypewriter from '@/lib/useTypewriter';
import { HeroProps } from '@/types/hero';
import Button from './button';

const Hero: React.FC<HeroProps> = ({ heroData }) => {
  const { name, roleTexts, bio, ctaButtons } = heroData;

  // Use the custom typewriter hook to get the animated text
  const displayedRole = useTypewriter(roleTexts, 2000, 100, 50);

  // Function to get icon component based on icon name
  const getIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case 'faenvelope':
        return <FaEnvelope />;
      case 'fadownload':
        return <FaDownload />;
      default:
        return null;
    }
  };

  return (
    <section id='hero' className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 pt-16">
      <motion.div
        className="max-w-4xl w-full text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Name */}
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          {name}
        </motion.h1>

        {/* Animated Role */}
        <motion.div
          className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-blue-600 dark:text-blue-400 mb-6 min-h-[3rem] sm:min-h-[4rem] md:min-h-[5rem]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <span className="mr-2">I'm a</span>
          <span className="font-semibold inline-block min-w-[150px] sm:min-w-[200px] md:min-w-[250px] text-left">
            {displayedRole}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8, repeatType: "reverse" }}
              className="ml-1 inline-block w-1 h-8 bg-blue-600 dark:bg-blue-400 align-middle"
            >
              |
            </motion.span>
          </span>
        </motion.div>

        {/* Bio */}
        <motion.p
          className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 mb-10 max-w-2xl mx-auto px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          {bio}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          {ctaButtons.map((button, index) => (
            <Button
              key={index}
              text={button.text}
              link={button.link}
              variant={button.variant || 'primary'}
              icon={button.icon ? getIcon(button.icon) : undefined}
            />
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <span className="text-sm text-gray-500 dark:text-gray-400 mb-2">Scroll down</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <svg
              className="w-6 h-6 text-gray-400 dark:text-gray-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;