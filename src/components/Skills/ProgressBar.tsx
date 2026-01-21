import React from 'react';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  percentage: number;
  isVisible?: boolean;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ percentage, isVisible = true }) => {
  return (
    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
      <motion.div
        className="h-2.5 rounded-full bg-blue-600 dark:bg-blue-500"
        initial={{ width: 0 }}
        animate={{
          width: isVisible ? `${percentage}%` : '0%'
        }}
        transition={{
          duration: 1.5,
          ease: "easeOut"
        }}
      />
    </div>
  );
};

export default ProgressBar;