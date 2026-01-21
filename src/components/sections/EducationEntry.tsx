'use client';

import React from 'react';
import { FaCheck, FaClock } from 'react-icons/fa';
import { EducationEntry } from '@/types/about';

interface EducationEntryProps {
  entry: EducationEntry;
}

const EducationEntryComponent: React.FC<EducationEntryProps> = ({ entry }) => {
  const getStatusIcon = () => {
    if (entry.status === 'completed') {
      return <FaCheck className="text-green-500 mr-2 flex-shrink-0" />;
    } else {
      return <FaClock className="text-yellow-500 mr-2 flex-shrink-0" />;
    }
  };

  return (
    <div className="flex items-start mb-6 last:mb-0 group hover:scale-[1.02] transition-transform duration-200 ease-in-out">
      <div className="mr-4 mt-1">
        {getStatusIcon()}
      </div>
      <div className="transition-all duration-200 ease-in-out group-hover:text-blue-600 dark:group-hover:text-blue-400">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">{entry.degree}</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-1">{entry.institution}</p>
        <p className="text-gray-500 dark:text-gray-400 text-sm">{entry.years}</p>
        <span className={`inline-block mt-2 px-2 py-1 rounded-full text-xs font-medium ${
          entry.status === 'completed'
            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100'
            : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100'
        }`}>
          {entry.status === 'completed' ? 'Completed' : 'In Progress'}
        </span>
      </div>
    </div>
  );
};

export default EducationEntryComponent;