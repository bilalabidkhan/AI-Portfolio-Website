'use client'

import ContactForm from './ContactForm'
import { developerProfile } from '@/lib/developer-profile'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'

export default function Contact() {
  // Get contact information from the developer profile
  const { contactInfo } = developerProfile;

  // Function to get the appropriate icon for social links
  const getSocialIcon = (socialName: string) => {
    switch(socialName.toLowerCase()) {
      case 'github':
        return <FaGithub />;
      case 'linkedin':
        return <FaLinkedin />;
      case 'twitter':
        return <FaTwitter />;
      default:
        return <FaEnvelope />;
    }
  };

  // Get social links from contact info
  const socialLinks = [];
  if (contactInfo.github) socialLinks.push({ name: 'GitHub', url: contactInfo.github, icon: 'FaGithub' });
  if (contactInfo.linkedin) socialLinks.push({ name: 'LinkedIn', url: contactInfo.linkedin, icon: 'FaLinkedin '});
  if (contactInfo.twitter) socialLinks.push({ name: 'twitter', url: contactInfo.twitter, icon: 'FaTwitter' });
  if (contactInfo.email) socialLinks.push({ name: 'FaEnvelope', url: contactInfo.email, icon: 'FaEnvelope' });

  return (
    <section
      id="contact"
      className="py-20 bg-gray-50 dark:bg-gray-900"
      aria-labelledby="contact-heading"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 id="contact-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 dark:text-white">Get In Touch</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto dark:text-gray-300">
            Have a project in mind or want to discuss potential opportunities? Feel free to reach out!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact info column */}
          <div className="dark:text-white" role="region" aria-labelledby="contact-info-heading">
            <h3 id="contact-info-heading" className="text-xl font-semibold mb-4">Get in Touch</h3>
            <p className="mb-6">Passionate frontend developer with expertise in creating engaging user experiences and implementing AI-driven solutions. Committed to writing clean, efficient code and staying updated with the latest technologies.</p>

            <div className="space-y-4">
              <div className="flex items-center">
                <FaEnvelope className="mr-3 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                <span><strong>Email:</strong> {contactInfo.email}</span>
              </div>

              {contactInfo.phone && (
                <div className="flex items-center">
                  <FaPhone className="mr-3 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <span><strong>Phone:</strong> {contactInfo.phone}</span>
                </div>
              )}

              <div className="flex items-center">
                <FaMapMarkerAlt className="mr-3 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                <span><strong>Location:</strong> Karachi</span>
              </div>
            </div>

            {/* Social links */}
            <div className="mt-8" role="region" aria-labelledby="social-links-heading">
              <h4 id="social-links-heading" className="text-lg font-medium mb-4">Connect with me</h4>
              <div className="flex space-x-4">
                {socialLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
                    aria-label={`Link to ${link.name}`}
                  >
                    {getSocialIcon(link.name)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact form column */}
          <div role="region" aria-labelledby="contact-form-heading">
            <div className="bg-white rounded-xl shadow-lg p-8 dark:bg-gray-800">
              <h3 id="contact-form-heading" className="text-xl font-semibold mb-6 dark:text-white">Send a Message</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}