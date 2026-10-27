import React, { useEffect, useState } from 'react'
import Hero from './components/Hero'
import Statistics from './components/Statistics'
import Team from './components/Team'
import Features from './components/Features'
import Mission from './components/Mission'
import Accolades from './components/Accolades'
import Contact from './components/Contact'
import Navigation from './components/Navigation'
import Background from './components/Background'
import BandPerformances from './components/BandPerformances'
import OurStory from './components/OurStory'

const getPageFromHash = () => {
  if (window.location.hash === '#/band-performances') return 'performances'
  if (window.location.hash === '#/our-story') return 'story'
  return 'home'
}

function App() {
  const [page, setPage] = useState(getPageFromHash)

  useEffect(() => {
    const onHashChange = () => {
      const nextPage = getPageFromHash()
      setPage(nextPage)
      if (nextPage === 'performances' || nextPage === 'story') {
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
    }

    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (page !== 'home') return
    const sectionId = window.location.hash.replace('#', '')
    if (!sectionId || sectionId.startsWith('/')) return
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [page])

  return (
    <div className="min-h-screen relative">
      <Background />
      <Navigation currentPage={page} />
      {page === 'performances' ? (
        <BandPerformances />
      ) : page === 'story' ? (
        <OurStory />
      ) : (
        <>
          <Hero />
          <Statistics />
          <Team />
          <Accolades />
          <Features />
          <Mission />
          <Contact />
        </>
      )}
    </div>
  )
}

export default App
