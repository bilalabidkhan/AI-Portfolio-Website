'use client';

import React from 'react';
import { motion } from 'framer-motion';
import ProfessionalContent from './ProfessionalContent';
import EducationTimeline from './EducationTimeline';
import { EducationEntry } from '@/types/about';

// Sample data for the education timeline
const educationEntries: EducationEntry[] = [
  {
    id: 'matriculation',
    institution: 'High School',
    degree: 'Matriculation',
    years: '2018 – 2020',
    status: 'completed',
  },
  {
    id: 'intermediate',
    institution: 'College',
    degree: 'Intermediate',
    years: '2020 – 2022',
    status: 'completed',
  },
  {
    id: 'giaic',
    institution: 'GIAIC (Generative AI & Cloud Computing)',
    degree: 'Certification Program',
    years: '2024 – Present',
    status: 'in-progress',
  },
];

const AboutSection: React.FC = () => {
  return (
    <section id='about' className="py-16 px-4 max-w-6xl mx-auto animate-fadeIn">
      <div>
       <motion.h2
          className="text-4xl font-bold text-center mb-16 text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          About Us
        </motion.h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column: Education Timeline */}
        <div className="order-2 lg:order-1">
          <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Education</h2>
          <EducationTimeline entries={educationEntries} />
        </div>

        {/* Right Column: Professional Content */}
        <div className="order-1 lg:order-2">
          <ProfessionalContent />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;