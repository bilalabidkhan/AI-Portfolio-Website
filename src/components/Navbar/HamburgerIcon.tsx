import React from 'react';

interface HamburgerIconProps {
  isOpen: boolean;
  onClick: () => void;
}

const HamburgerIcon: React.FC<HamburgerIconProps> = ({ isOpen, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="flex flex-col justify-center items-center w-8 h-8 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md md:hidden"
      aria-label={isOpen ? "Close menu" : "Open menu"}
    >
      <span className={`bg-gray-800 dark:bg-gray-200 block w-6 h-0.5 mb-1.5 transition-transform duration-300 ease-in-out ${
        isOpen ? "rotate-45 translate-y-2" : ""
      }`}></span>
      <span className={`bg-gray-800 dark:bg-gray-200 block w-6 h-0.5 mb-1.5 transition-opacity duration-300 ease-in-out ${
        isOpen ? "opacity-0" : "opacity-100"
      }`}></span>
      <span className={`bg-gray-800 dark:bg-gray-200 block w-6 h-0.5 transition-transform duration-300 ease-in-out ${
        isOpen ? "-rotate-45 -translate-y-2" : ""
      }`}></span>
    </button>
  );
};

export default HamburgerIcon;