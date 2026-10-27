import React, { useState, useEffect } from 'react'

/**
 * Navigation component with smooth scroll behavior
 * Sticky header that appears on scroll with subtle background
 */
const Navigation = ({ currentPage = 'home' }) => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const goHomeSection = (id) => {
    if (window.location.hash.startsWith('#/')) {
      window.location.hash = id
      return
    }
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      window.location.hash = id
    }
  }

  const navLinkClass = (active) =>
    `transition-colors text-base md:text-lg font-medium ${
      active ? 'text-gray-900' : 'text-gray-700 hover:text-gray-900'
    }`

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="container-max px-6 md:px-12 lg:px-24 py-4">
        <div className="flex items-center justify-between">
          <div
            className="text-3xl md:text-4xl font-bold text-gray-900 cursor-pointer hover:text-gray-700 transition-colors tracking-tight"
            onClick={() => goHomeSection('hero')}
          >
            USCAPES
          </div>
          <div className="flex items-center space-x-4 md:space-x-8">
            <div className="flex items-center space-x-4 md:space-x-8">
              <button
                onClick={() => goHomeSection('hero')}
                className={`hidden md:inline ${navLinkClass(currentPage === 'home')}`}
              >
                Home
              </button>
              <button
                onClick={() => goHomeSection('features')}
                className={`hidden md:inline ${navLinkClass(false)}`}
              >
                Features
              </button>
              <a
                href="#/our-story"
                className={navLinkClass(currentPage === 'story')}
              >
                Our Story
              </a>
              <a
                href="#/band-performances"
                className={navLinkClass(currentPage === 'performances')}
              >
                Band Performance & Events
              </a>
              <button
                onClick={() => goHomeSection('contact')}
                className={`hidden md:inline ${navLinkClass(false)}`}
              >
                Contact
              </button>
            </div>
            <a
              href="https://apps.apple.com/us/app/uscapes/id6746058944"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <img
                src="https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/en-us?size=250x83&releaseDate=1704067200"
                alt="Download on the App Store"
                className="h-7 md:h-8 w-auto hover:opacity-80 transition-opacity"
              />
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navigation

