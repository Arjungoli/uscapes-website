import React, { useEffect, useRef, useState } from 'react'

/**
 * Accolades section showcasing achievements and recognition
 */
const Accolades = () => {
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

  const accolades = [
    {
      title: 'Lead4Change Grant',
      description: 'Recipient of Lead4Change $10,000 grant in 2025',
      icon: '🏆',
    },
    {
      title: 'Conrad Challenge',
      description: 'Conrad Challenge 2026',
      icon: '🚀',
    },
    {
      title: 'SCVSEFA 2025 & 2026',
      description: 'Physical Engineering & Biomedical Engineering',
      icon: '⭐',
    },
    {
      title: 'IEEE Technical Excellence Award',
      description: '2026 Synopsys Championship Award Winner',
      icon: '⚡',
    },
  ]

  return (
    <section
      id="accolades"
      ref={sectionRef}
      className="section-padding bg-white"
    >
      <div className="container-max">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">
            Accolades
          </h2>
          <p className="text-xl text-gray-600 mb-16 text-center max-w-2xl mx-auto">
            Recognition for innovation and impact in AI wearables technology
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {accolades.map((accolade, index) => (
              <div
                key={index}
                className={`bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-sm border border-gray-100 
                          hover:shadow-lg hover:border-gray-200 transition-all duration-300
                          transform hover:-translate-y-1
                          ${
                            isVisible
                              ? 'opacity-100 translate-y-0'
                              : 'opacity-0 translate-y-8'
                          }`}
                style={{
                  transitionDelay: `${index * 150}ms`,
                }}
              >
                <div className="text-5xl mb-4 text-center">{accolade.icon}</div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3 text-center">
                  {accolade.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-center">
                  {accolade.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Accolades

