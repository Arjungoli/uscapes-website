import React, { useEffect, useRef, useState } from 'react'

/**
 * Research section explaining the neuroscience foundation
 * Split layout with clean typography and visual hierarchy
 */
const Research = () => {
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

  const researchAreas = [
    {
      title: 'Auditory Perception',
      description: 'Understanding how the brain processes spatial audio cues and how these signals influence cognitive states and attention.',
    },
    {
      title: 'Brainwave Entrainment',
      description: 'Exploring how specific frequency patterns can synchronize brain activity to promote desired mental states like focus or relaxation.',
    },
    {
      title: 'Spatial Audio Processing',
      description: 'Leveraging binaural and ambisonic techniques to create realistic three-dimensional sound environments that enhance immersion.',
    },
  ]

  return (
    <section
      id="research"
      ref={sectionRef}
      className="section-padding bg-white"
    >
      <div className="container-max">
        <div className="max-w-6xl mx-auto">
          <div
            className={`space-y-12 transition-all duration-1000 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Research & Technology
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                USCAPES is built on a foundation of neuroscience research and 
                cutting-edge audio technology. Our approach integrates insights 
                from cognitive science, auditory perception studies, and spatial 
                audio engineering.
              </p>
            </div>

            {/* Research Areas Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              {researchAreas.map((area, index) => (
                <div
                  key={index}
                  className="p-6 border-l-4 border-gray-900 hover:border-gray-700 transition-colors"
                  style={{
                    transitionDelay: `${index * 150}ms`,
                  }}
                >
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {area.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {area.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Use Cases Section */}
            <div className="mt-20 pt-16 border-t border-gray-200">
              <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Use Cases
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center p-6">
                  <div className="text-3xl mb-4">🎯</div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">
                    Focus & Productivity
                  </h4>
                  <p className="text-gray-600">
                    Enhance concentration and cognitive performance during work or study sessions
                  </p>
                </div>
                <div className="text-center p-6">
                  <div className="text-3xl mb-4">🧘</div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">
                    Relaxation & Wellness
                  </h4>
                  <p className="text-gray-600">
                    Support meditation, stress reduction, and mental well-being through calming soundscapes
                  </p>
                </div>
                <div className="text-center p-6">
                  <div className="text-3xl mb-4">🔬</div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">
                    Research & Education
                  </h4>
                  <p className="text-gray-600">
                    Explore the intersection of neuroscience, audio technology, and cognitive enhancement
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Research

