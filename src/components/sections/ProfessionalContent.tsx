'use client';

import React from 'react';

interface ProfessionalContentProps {
  title?: string;
  description?: string;
  expertise?: string[];
  interests?: string[];
}

const ProfessionalContent: React.FC<ProfessionalContentProps> = ({
  title = "Web Developer & AI Developer",
  description = "Passionate about creating clean UI/UX experiences and building scalable solutions with modern technologies. Focused on leveraging AI and generative models to enhance user experiences and streamline development processes.",
  expertise = ["React", "Next.js", "Tailwind CSS", "JavaScript", "TypeScript", "Node.js"],
  interests = ["AI", "Generative AI", "AI agents & chatbots", "Clean UI/UX", "Scalable Solutions", "Continuous Learning"]
}) => {
  return (
    <div className="flex flex-col animate-fadeIn">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">{title}</h2>

      <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed hover:text-gray-700 dark:hover:text-gray-200 transition-colors duration-300">
        {description}
      </p>

      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">Expertise</h3>
        <div className="flex flex-wrap gap-2">
          {expertise.map((item, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100 rounded-full text-sm font-medium hover:bg-blue-200 dark:hover:bg-blue-800 transform hover:scale-105 transition-transform duration-200"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">Interests</h3>
        <div className="flex flex-wrap gap-2">
          {interests.map((interest, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100 rounded-full text-sm font-medium hover:bg-purple-200 dark:hover:bg-purple-800 transform hover:scale-105 transition-transform duration-200"
            >
              {interest}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfessionalContent;