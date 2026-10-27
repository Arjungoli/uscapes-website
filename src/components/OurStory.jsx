import React, { useEffect } from 'react'

const pressItems = [
  {
    id: 'x-mercnews',
    outlet: 'Mercury News on X',
    date: 'July 9, 2026',
    title: 'Mercury News shares the USCAPES story on X',
    summary:
      'The Mercury News posted about Arjun Goli’s project: an AI hearing aid that can isolate specific voices in noisy environments, starting from a school assignment.',
    href: 'https://x.com/mercnews/status/2075043674753208674',
    cta: 'View the post',
    embed: 'x',
  },
  {
    id: 'cee-newsletter',
    outlet: 'Center for Excellence in Education',
    date: 'October 2026',
    title: 'STEM Trailblazer of the Month: From Engineering to Empathy',
    summary:
      'CEE’s TEP & Lyceums newsletter names Arjun Goli STEM Trailblazer of the Month, covering USCAPES, senior-community research, and AI sound-source isolation.',
    href: 'https://www.cee.org/sites/default/files/new/newsletters/tep%2Blyc/October%202026%20Newsletter.pdf',
    embedSrc: '/press/cee-october-2026-newsletter.pdf',
    cta: 'Open the newsletter PDF',
    embed: 'pdf',
  },
  {
    id: 'mercury-news',
    outlet: 'The Mercury News',
    date: 'July 8, 2026',
    title: 'Saratoga teen develops AI-powered hearing aid to help older adults',
    summary:
      'Bay Area News Group covers how Arjun Goli turned a school science-fair idea into USCAPES — an AI hearing-aid project built with feedback from seniors across the South Bay.',
    href: 'https://www.mercurynews.com/2026/07/08/saratoga-teen-develops-ai-powered-hearing-aid-to-help-older-adults/',
    image: '/press/saratoga-teen-hearing-aid.jpg',
    cta: 'Read the article',
    embed: 'article',
  },
  {
    id: 'press-democrat',
    outlet: 'The Press Democrat',
    date: 'July 8, 2026',
    title: 'Saratoga teen develops AI-powered hearing aid to help older adults',
    summary:
      'The Press Democrat features the same profile of USCAPES, from the Lead4Change grant to work with Morning Star Senior Living and a focus on smarter, not just louder, hearing technology.',
    href: 'https://www.pressdemocrat.com/2026/07/08/saratoga-teen-develops-ai-powered-hearing-aid-to-help-older-adults/',
    image: '/press/saratoga-teen-hearing-aid.jpg',
    cta: 'Read the article',
    embed: 'article',
  },
  {
    id: 'silicon-valley',
    outlet: 'Silicon Valley',
    date: 'July 8, 2026',
    title: 'Saratoga teen develops AI-powered hearing aid to help older adults',
    summary:
      'SiliconValley.com republishes the Bay Area News Group piece on USCAPES, highlighting iteration with older adults and recognition from IEEE and the City of Saratoga.',
    href: 'https://www.siliconvalley.com/2026/07/08/saratoga-teen-develops-ai-powered-hearing-aid-to-help-older-adults/',
    image: '/press/saratoga-teen-hearing-aid.jpg',
    cta: 'Read the article',
    embed: 'article',
  },
]

const OurStory = () => {
  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://platform.twitter.com/widgets.js'
    script.async = true
    script.charset = 'utf-8'
    document.body.appendChild(script)

    return () => {
      document.body.removeChild(script)
    }
  }, [])

  return (
    <main id="our-story" className="pt-28 pb-8 min-h-screen">
      <section className="section-padding pt-8">
        <div className="container-max">
          <div className="max-w-6xl mx-auto">
            <p className="text-sm font-medium tracking-wide uppercase text-gray-500 mb-3 text-center">
              Press & recognition
            </p>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 text-center animate-fade-in-up">
              Our Story
            </h1>
            <p className="text-lg md:text-xl text-gray-600 text-center max-w-3xl mx-auto mb-16 leading-relaxed">
              USCAPES started as a student project to help older adults hear more clearly.
              These features follow how that idea grew into an AI-powered wearable, with
              coverage from Bay Area newsrooms and national STEM programs.
            </p>

            <div className="space-y-8">
              {pressItems.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 md:p-8"
                >
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-500 mb-2">
                    {item.outlet} · {item.date}
                  </p>
                  <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-3">
                    {item.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed mb-6">{item.summary}</p>

                  {item.embed === 'article' && (
                    <div className="mb-6 overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                      {item.image && (
                        <img
                          src={item.image}
                          alt=""
                          className="w-full max-h-72 object-cover object-center"
                        />
                      )}
                      <iframe
                        src={item.href}
                        title={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="w-full h-[36rem] md:h-[44rem] bg-white"
                      />
                    </div>
                  )}

                  {item.embed === 'x' && (
                    <div className="mb-6 overflow-hidden">
                      <blockquote className="twitter-tweet" data-dnt="true">
                        <a href={item.href}>
                          View this post on X from {item.outlet}
                        </a>
                      </blockquote>
                    </div>
                  )}

                  {item.embed === 'pdf' && (
                    <div className="mb-6 w-full overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                      <iframe
                        src={item.embedSrc}
                        title={item.title}
                        className="w-full h-[32rem] md:h-[40rem]"
                      />
                    </div>
                  )}

                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-6 py-3 rounded-lg bg-gray-900 text-white text-sm font-medium
                             hover:bg-gray-800 transition-all duration-300 hover:shadow-lg"
                  >
                    {item.cta}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-white border-t border-gray-200 py-12 mt-16">
        <div className="container-max section-padding py-0">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm text-gray-600">
            <p className="font-semibold text-gray-900">USCAPES</p>
            <div className="flex flex-wrap gap-4">
              <a href="#hero" className="hover:text-gray-900 transition-colors">
                Home
              </a>
              <a href="#/our-story" className="hover:text-gray-900 transition-colors">
                Our Story
              </a>
              <a href="#/band-performances" className="hover:text-gray-900 transition-colors">
                Band Performance & Events
              </a>
              <a href="#contact" className="hover:text-gray-900 transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}

export default OurStory
