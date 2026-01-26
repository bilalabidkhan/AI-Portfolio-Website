'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaServer, FaWrench, FaRobot } from 'react-icons/fa';
import ProgressBar from './ProgressBar';

interface SkillItem {
  name: string;
  percentage: number;
  icon: string;
  category: 'frontend' | 'backend' | 'tools' | 'ai';
}

interface SkillCategory {
  name: "Frontend" | "Backend" | "Tools" | "AI Developer Skills";
  skills: SkillItem[];
}

interface SkillsProps {
  skillsData: SkillCategory[];
}

const Skills: React.FC<SkillsProps> = ({ skillsData }) => {
  const [isVisible, setIsVisible] = useState<Record<string, boolean>>({});
  const elementsRef = useRef<Record<string, HTMLElement | null>>({});

  // Function to get icon component based on icon name
  const getIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case 'facode':
        return <FaCode className="text-blue-500 dark:text-blue-400" />;
      case 'faserver':
        return <FaServer className="text-green-500 dark:text-green-400" />;
      case 'fawrench':
        return <FaWrench className="text-yellow-500 dark:text-yellow-400" />;
      case 'farobot':
        return <FaRobot className="text-purple-500 dark:text-purple-400" />;
      default:
        return <FaCode className="text-blue-500 dark:text-blue-400" />;
    }
  };

  // Set up intersection observer to trigger animations when elements come into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id;
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [id]: true }));
          } else {
            setIsVisible(prev => ({ ...prev, [id]: false }));
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe all skill items
    Object.values(elementsRef.current).forEach((element) => {
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      Object.values(elementsRef.current).forEach((element) => {
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []);

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          className="text-4xl font-bold text-center mb-16 text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          My Skills
        </motion.h2>

        <div id='skills' className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {skillsData.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <div className="flex items-center mb-6">
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  {category.name}
                </h3>
              </div>

              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => {
                  const skillId = `skill-${categoryIndex}-${skillIndex}`;
                  return (
                    <div
                      key={skillIndex}
                      id={skillId}
                      ref={(el) => {
                        elementsRef.current[skillId] = el; // assign kar do
                      }}
                      className="group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          {getIcon(skill.icon)}
                          <span className="text-lg font-medium text-gray-800 dark:text-gray-200">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-gray-600 dark:text-gray-400 font-medium">
                          {skill.percentage}%
                        </span>
                      </div>
                      <ProgressBar
                        percentage={skill.percentage}
                        isVisible={isVisible[skillId] || false}
                      />
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;