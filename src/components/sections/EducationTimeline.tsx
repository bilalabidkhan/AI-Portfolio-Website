'use client';

import React from 'react';
import EducationEntryComponent from './EducationEntry';
import { EducationEntry } from '@/types/about';

interface EducationTimelineProps {
  entries: EducationEntry[];
}

const EducationTimeline: React.FC<EducationTimelineProps> = ({ entries }) => {
  return (
    <div className="border-l-2 border-gray-200 dark:border-gray-700 pl-6 ml-4 relative">
      {entries.map((entry, index) => (
        <div key={entry.id} className="relative">
          {/* Connectors */}
          <div className="absolute -left-10 top-3 w-6 h-0.5 bg-gray-300 dark:bg-gray-600"></div>
          <div className="absolute -left-10 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-600"></div>

          <EducationEntryComponent entry={entry} />
        </div>
      ))}
    </div>
  );
};

export default EducationTimeline;