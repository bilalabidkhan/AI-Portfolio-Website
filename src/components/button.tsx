import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface ButtonProps {
  text: string;
  link: string;
  variant?: 'primary' | 'secondary';
  icon?: React.ReactNode;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  text,
  link,
  variant = 'primary',
  icon,
  className = ''
}) => {
  const baseClasses = "px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2";

  const variantClasses = variant === 'primary'
    ? "bg-blue-600 hover:bg-blue-700 text-white border border-blue-500 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 dark:bg-blue-700 dark:hover:bg-blue-600 dark:border-blue-600"
    : "bg-transparent hover:bg-gray-100 text-gray-800 border border-gray-300 hover:border-gray-400 dark:text-gray-200 dark:hover:bg-gray-800 dark:border-gray-600 dark:hover:border-gray-500";

  const buttonClasses = `${baseClasses} ${variantClasses} ${className}`;

  // Determine if it's an external link or internal
  const isExternal = link.startsWith('http') || link.startsWith('mailto:') || link.startsWith('tel:');

  if (isExternal) {
    return (
      <motion.a
        href={link}
        className={buttonClasses}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        target={link.startsWith('mailto:') || link.startsWith('tel:') ? "_self" : "_blank"}
        rel={link.startsWith('http') ? "noopener noreferrer" : undefined}
      >
        {icon && icon}
        {text}
      </motion.a>
    );
  }

  return (
    <Link href={link}>
      <motion.button
        className={buttonClasses}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        {icon && icon}
        {text}
      </motion.button>
    </Link>
  );
};

export default Button;