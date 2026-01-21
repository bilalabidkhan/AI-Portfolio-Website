'use client'

import { developerProfile } from '@/lib/developer-profile'

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              {developerProfile.bio}
            </p>

            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              With extensive experience in full-stack development and artificial intelligence, I specialize in creating innovative solutions that bridge the gap between advanced AI technologies and practical web applications.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed">
              I am passionate about leveraging machine learning, natural language processing, and computer vision to build applications that make a real impact in people's lives.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}