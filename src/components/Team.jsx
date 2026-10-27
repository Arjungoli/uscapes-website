import React, { useEffect, useRef, useState } from 'react'

/**
 * Team section showcasing team members
 */
const Team = () => {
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

  const teamMembers = [
    {
      name: 'Arjun Goli',
      title: 'Founder and CEO',
      image: '/images/Arjun_1.jpeg',
    },
  ]

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-gradient-to-b from-white to-gray-50"
    >
      <div className="container-max">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">
            Meet the Team
          </h2>
          <p className="text-xl text-gray-600 mb-16 text-center max-w-2xl mx-auto">
            USCAPES is led by a dedicated team and a passionate founder who are passionate about revolutionizing 
            AI wearables through innovative technology. Our team combines expertise in 
            neuroscience, AI, engineering, and business to make affordable, adaptive intelligent devices 
            accessible to everyone.
          </p>

          <div className="grid grid-cols-1 gap-8 md:gap-12 max-w-md mx-auto">
            {teamMembers.map((member, index) => (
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
                <div className="mb-6 rounded-full overflow-hidden w-64 h-64 mx-auto bg-gray-200 flex items-center justify-center">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-lg text-gray-600">
                  {member.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Team

