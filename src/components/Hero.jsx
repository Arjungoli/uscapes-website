import React, { useEffect, useRef } from 'react'
import FeaturedRibbon from './FeaturedRibbon'

/**
 * Hero section with bold headline and primary CTA
 * Features fade-in animations and gradient background
 */
const Hero = () => {
  const heroRef = useRef(null)

  useEffect(() => {
    // Trigger fade-in animation on mount
    if (heroRef.current) {
      heroRef.current.classList.add('animate-fade-in')
    }
  }, [])

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative overflow-hidden min-h-[100svh] flex flex-col pt-20 md:pt-24"
    >
      <div className="flex-1 flex flex-col justify-center container-max px-6 md:px-12 lg:px-24 py-4 md:py-6 relative z-10 text-center w-full min-h-0">
        <div className="max-w-4xl mx-auto space-y-4 md:space-y-5">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-[1.1] animate-fade-in-up">
            AI-Powered Wearables, Reimagined
          </h1>

          <p className="text-base md:text-lg lg:text-xl text-gray-700 font-light max-w-3xl mx-auto animate-fade-in-delay leading-relaxed">
            USCAPES is building the next generation of AI wearables, combining neuroscience, machine learning, and affordable hardware
            to create intelligent devices that adapt in real-time. Our AI-powered wearables learn from you, enhancing your daily life
            through personalized, adaptive technology—at a fraction of traditional costs.
          </p>
        </div>
      </div>

      <div className="relative z-10 w-full mt-auto shrink-0">
        <FeaturedRibbon />
      </div>
    </section>
  )
}

export default Hero
