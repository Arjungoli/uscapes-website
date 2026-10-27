import React, { useEffect, useRef, useState } from 'react'

/**
 * Statistics section with key metrics
 */
const Statistics = () => {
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

  const stats = [
    {
      number: '1B+',
      description: 'people worldwide could benefit from affordable AI wearables',
      source: 'Market Research',
    },
    {
      number: '60%',
      description: 'improvement in performance vs. traditional devices in early testing',
      source: 'USCAPES Early Models',
    },
    {
      number: '80%',
      description: 'cost reduction compared to traditional AI wearables',
      source: 'USCAPES Pricing',
    },
  ]

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-white"
    >
      <div className="container-max">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center">
            The Accessibility Challenge
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`text-center transition-all duration-1000 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{
                  transitionDelay: `${index * 150}ms`,
                }}
              >
                <div className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
                  {stat.number}
                </div>
                <p className="text-lg md:text-xl text-gray-700 mb-2 leading-relaxed">
                  {stat.description}
                </p>
                <p className="text-sm text-gray-500 italic">
                  {stat.source}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Statistics

