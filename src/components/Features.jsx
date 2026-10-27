import React, { useEffect, useRef, useState } from 'react'

/**
 * Features section with card-based layout
 * Showcases key offerings with hover effects and staggered animations
 */
const Features = () => {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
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

  const features = [
    {
      title: 'AI-Powered Adaptive Technology',
      description: 'Our wearables use advanced AI and machine learning to adapt in real-time to your needs. The devices learn from your behavior, preferences, and environment, continuously optimizing performance. This delivers intelligence comparable to high-end devices at a fraction of the cost.',
      icon: '🤖',
    },
    {
      title: 'Affordable & Accessible',
      description: 'Traditional AI wearables cost thousands and are locked behind proprietary ecosystems. USCAPES dramatically reduces costs while maintaining high performance, making intelligent wearables accessible to students, underserved communities, and people in developing regions who previously couldn\'t afford cutting-edge technology.',
      icon: '💰',
    },
    {
      title: 'Personalized & Learning',
      description: 'Our system doesn\'t just work out of the box—it gets better the more you use it. The AI learns your preferences, patterns, and needs, adapting continuously. A companion app lets you fine-tune settings, track performance, and see how the device evolves with you over time.',
      icon: '🎯',
    },
    {
      title: 'Real-World Performance',
      description: 'Our AI wearables are designed for everyday use, delivering consistent performance across diverse environments. Our lightweight, comfortable design ensures you can wear them all day, whether at work, in social settings, or during daily activities. The technology works seamlessly in the background, enhancing your life without getting in the way.',
      icon: '📊',
    },
  ]

  return (
    <section
      id="features"
      ref={sectionRef}
      className="section-padding bg-gradient-to-b from-white to-gray-50"
    >
      <div className="container-max">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">
            Why USCAPES
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`bg-white p-8 rounded-2xl shadow-sm border border-gray-100 
                          hover:shadow-lg hover:border-gray-200 transition-all duration-300
                          transform hover:-translate-y-1
                          ${
                            isVisible
                              ? 'opacity-100 translate-y-0'
                              : 'opacity-0 translate-y-8'
                          }`}
                style={{
                  transitionDelay: `${index * 100}ms`,
                }}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features

