'use client'

import Image from 'next/image'
import { developerProfile } from '@/lib/developer-profile'

export default function Hero() {
  return (
    <section id="" className="py-20 md:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-12 md:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              Hi, I'm <span className="text-blue-600">{developerProfile.name}</span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-gray-700 mb-6">
              {developerProfile.role}
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-lg">
              {developerProfile.bio}
            </p>
            <div className="flex space-x-4">
              <a
                href="#contact"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors duration-200"
              >
                Contact Me
              </a>
              <a
                href="#projects"
                className="bg-white hover:bg-gray-100 text-blue-600 border border-blue-600 font-medium py-2 px-6 rounded-lg transition-colors duration-200"
              >
                View Projects
              </a>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white shadow-xl">
              {/* <Image
                src={developerProfile.profileImage}
                alt={`${developerProfile.name}'s profile`}
                layout="fill"
                objectFit="cover"
                className="rounded-full"
              /> */}   
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}