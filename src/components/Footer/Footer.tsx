import React from 'react';
import Link from 'next/link';
import { FaFacebook, FaInstagram, FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';

interface FooterLeftSection {
  name: string;
  bio: string;
}

interface SocialLink {
  platform: "facebook" | "instagram" | "linkedin" | "github" | "gmail";
  url: string;
  icon: string;
}

interface NavMenu {
  logoText: string;
  navLinks: { name: string; href: string }[];
}

interface FooterContent {
  leftSection: FooterLeftSection;
  middleSection: NavMenu;
  rightSection: SocialLink[];
  copyrightText: string;
}

interface FooterProps {
  footerData: FooterContent;
}

const Footer: React.FC<FooterProps> = ({ footerData }) => {
  // Function to get icon component based on platform
  const getSocialIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'facebook':
        return <FaFacebook className="text-xl" />;
      case 'instagram':
        return <FaInstagram className="text-xl" />;
      case 'linkedin':
        return <FaLinkedin className="text-xl" />;
      case 'github':
        return <FaGithub className="text-xl" />;
      case 'gmail':
      case 'email':
        return <FaEnvelope className="text-xl" />;
      default:
        return <FaEnvelope className="text-xl" />;
    }
  };

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Left Section */}
          <div>
            <h3 className="text-xl font-bold mb-4">{footerData.leftSection.name}</h3>
            <p className="text-gray-400 mb-6">
              {footerData.leftSection.bio}
            </p>
          </div>

          {/* Middle Section - Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerData.middleSection.navLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Section - Social Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Connect With Me</h3>
            <div className="flex space-x-4">
              {footerData.rightSection.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                  aria-label={social.platform}
                >
                  {getSocialIcon(social.platform)}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500">
          <p>{footerData.copyrightText}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;