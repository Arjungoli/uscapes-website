import React, { useEffect, useRef, useState } from 'react'

/**
 * Mission statement section
 */
const Mission = () => {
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
              OUR MISSION
            </h2>
            
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                At USCAPES, we're tackling a fundamental problem in the wearables industry: intelligent devices are too expensive 
                and locked behind proprietary technology. Most AI wearables today cost thousands, require specialized setup, and 
                run on closed, locked-down platforms. This leaves students, families on tight budgets, and people in underserved 
                areas unable to access cutting-edge technology that could enhance their daily lives.
              </p>
              
              <p>
                USCAPES wants to change this. We're building AI wearables from the ground up, combining neuroscience, 
                machine learning, and affordable hardware to democratize intelligent technology. Instead of sticking to the usual, 
                pricey approach, we use AI to learn from users, adapt in real-time, and personalize experiences to each person's needs. 
                The result? Better performance at a much lower cost. We're proving that advanced AI wearables don't have to be 
                exclusive or require specialized knowledge to use.
              </p>
              
              <p>
                By focusing on affordability, accessibility, and open innovation, USCAPES breaks the idea 
                that quality AI wearables are only for a select few. We're bridging the gap between advanced 
                research and real, wearable devices people can use in everyday life, turning scientific 
                discovery into practical technology faster.
              </p>
              
              <p>
                In the end, USCAPES is here to make AI wearables smarter, fairer, and actually within 
                reach, so everyone can benefit from personalized, adaptive technology regardless of cost or complexity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Mission

