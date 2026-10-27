import React, { useEffect, useRef, useState } from 'react'

/**
 * About section explaining USCAPES' mission
 * Uses intersection observer for scroll-triggered animations
 */
const About = () => {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding bg-white"
    >
      <div className="container-max">
        <div className="max-w-4xl mx-auto">
          <div
            className={`space-y-6 transition-all duration-1000 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
              About USCAPES
            </h2>
            
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                USCAPES is a cutting-edge platform that combines immersive spatial audio 
                technology with neuroscience research to create soundscapes that enhance 
                cognitive function, focus, and mental well-being.
              </p>
              
              <p>
                Our approach is grounded in the science of auditory perception and brain 
                function. By leveraging spatial audio techniques and research-backed 
                frequency patterns, we design sound environments that can influence brain 
                activity, promote relaxation, and improve concentration.
              </p>
              
              <p>
                Whether you're seeking deeper focus for work, enhanced relaxation for 
                meditation, or exploring the intersection of sound and neuroscience, 
                USCAPES provides an evidence-based pathway to better cognitive experiences.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

