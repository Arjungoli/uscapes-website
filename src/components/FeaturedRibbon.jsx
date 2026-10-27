import React from 'react'

const pressItems = [
  {
    name: 'Mercury News',
    logo: '/press/logos/mercury-news.png',
    href: '#/our-story',
  },
  {
    name: 'Press Democrat',
    logo: '/press/logos/press-democrat.png',
    href: '#/our-story',
  },
  {
    name: 'Mercury News on X',
    logo: '/press/logos/x.svg',
    href: '#/our-story',
  },
  {
    name: 'Silicon Valley',
    logo: '/press/logos/silicon-valley.png',
    href: '#/our-story',
  },
  {
    name: 'Center of Excellence in Education',
    logo: '/press/logos/cee.png',
    href: '#/our-story',
  },
]

const awardItems = [
  {
    name: 'Lead4Change',
    logo: '/press/logos/lead4change.svg',
    href: 'https://lead4change.org',
    wide: true,
  },
  {
    name: 'Synopsys',
    logo: '/press/logos/synopsys-outreach.png',
    href: 'https://science-fair.org',
    wide: true,
  },
  {
    name: 'Conrad Challenge',
    logo: '/press/logos/conrad-awards.png',
    href: 'https://conradchallenge.awardsplatform.com',
  },
  {
    name: 'Silicon Valley Science and Engineering Fair',
    logo: '/press/logos/scvsefa-seal.png',
    href: 'https://science-fair.org',
    round: true,
  },
  {
    name: 'IEEE Technical Excellence Award',
    logo: '/press/logos/ieee.png',
    href: 'https://www.ieee.org',
  },
]

const LogoMark = ({ item, labelPrefix }) => {
  const isExternal = item.href.startsWith('http')

  return (
    <a
      href={item.href}
      className="flex items-center gap-3 shrink-0 px-7 md:px-9 text-gray-800 hover:text-gray-950 transition-colors"
      aria-label={`${labelPrefix} ${item.name}`}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <img
        src={item.logo}
        alt=""
        className={
          item.wide
            ? 'h-7 md:h-8 w-auto max-w-[180px] object-contain bg-white'
            : `h-8 w-8 md:h-9 md:w-9 ${item.round ? 'rounded-full object-cover' : 'rounded-md object-contain p-0.5'} shadow-sm bg-white`
        }
      />
      {!item.wide && (
        <span className="text-base md:text-lg font-semibold tracking-tight whitespace-nowrap">
          {item.name}
        </span>
      )}
    </a>
  )
}

const RibbonRow = ({ label, items, labelPrefix, durationClass = 'animate-marquee' }) => {
  const loop = [...items, ...items]

  return (
    <div className="flex items-center overflow-hidden">
      <div className="shrink-0 px-4 md:px-6 py-2.5 md:py-3 border-r border-gray-200 bg-white/90 min-w-[8.5rem] md:min-w-[10.5rem]">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
          {label}
        </p>
      </div>
      <div className="overflow-hidden flex-1 py-2.5 md:py-3 group">
        <div className={`flex w-max ${durationClass} group-hover:[animation-play-state:paused]`}>
          {loop.map((item, index) => (
            <React.Fragment key={`${item.name}-${index}`}>
              <LogoMark item={item} labelPrefix={labelPrefix} />
              <span
                className="text-gray-300 text-xl leading-none select-none self-center"
                aria-hidden="true"
              >
                ·
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  )
}

const FeaturedRibbon = () => (
  <section
    id="featured-in"
    className="relative z-10 w-full border-y border-gray-200 bg-white/80 backdrop-blur-sm"
    aria-label="Featured in and awards received"
  >
    <RibbonRow
      label="Featured in"
      items={pressItems}
      labelPrefix="Featured in"
    />
    <div className="border-t border-gray-200">
      <RibbonRow
        label="Awards received"
        items={awardItems}
        labelPrefix="Award"
        durationClass="animate-marquee-slow"
      />
    </div>
  </section>
)

export default FeaturedRibbon
