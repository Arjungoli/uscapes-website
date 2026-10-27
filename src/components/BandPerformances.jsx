import React, { useMemo, useState } from 'react'
import { bandName, performances } from '../data/performances'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const performanceVideos = [
  { id: '-lHjOh6NjSM', title: 'USCAPES band performance' },
  { id: 'xISS3uwOd6c', title: 'USCAPES band performance video' },
  { id: 'Cq8eDDF1vmU', title: 'USCAPES performance recording' },
  { id: 'TpW4T6jIZTY', title: 'USCAPES live performance' },
  { id: 'wz8-QY185n4', title: 'USCAPES performance video' },
  { id: 'DZ2so-4xpSk', title: 'USCAPES event video' },
]

const parseDate = (iso) => {
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year, month - 1, day)
}

const toIso = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate())

const formatLongDate = (iso) =>
  parseDate(iso).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

const BandPerformances = () => {
  const today = startOfDay(new Date())
  const todayIso = toIso(today)

  const [visibleMonth, setVisibleMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1))
  const [selectedDate, setSelectedDate] = useState(todayIso)
  const [filter, setFilter] = useState('upcoming')

  const eventsByDate = useMemo(() => {
    return performances.reduce((map, event) => {
      if (!map[event.date]) map[event.date] = []
      map[event.date].push(event)
      return map
    }, {})
  }, [])

  const calendarDays = useMemo(() => {
    const year = visibleMonth.getFullYear()
    const month = visibleMonth.getMonth()
    const firstDay = new Date(year, month, 1)
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const leadingBlanks = firstDay.getDay()
    const cells = []

    for (let i = 0; i < leadingBlanks; i += 1) {
      cells.push(null)
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      cells.push(new Date(year, month, day))
    }
    while (cells.length % 7 !== 0) {
      cells.push(null)
    }
    return cells
  }, [visibleMonth])

  const selectedEvents = eventsByDate[selectedDate] || []

  const sortedEvents = useMemo(() => {
    return [...performances].sort((a, b) => a.date.localeCompare(b.date))
  }, [])

  const filteredEvents = sortedEvents.filter((event) => {
    if (filter === 'upcoming') return parseDate(event.date) >= today
    if (filter === 'past') return parseDate(event.date) < today
    return true
  })

  const nextShow = sortedEvents.find((event) => parseDate(event.date) >= today)

  const shiftMonth = (delta) => {
    setVisibleMonth((current) => new Date(current.getFullYear(), current.getMonth() + delta, 1))
  }

  const monthLabel = visibleMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })

  return (
    <main id="band-performances" className="pt-28 pb-8 min-h-screen">
      <section className="section-padding pt-8">
        <div className="container-max">
          <div className="max-w-6xl mx-auto">
            <p className="text-sm font-medium tracking-wide uppercase text-gray-500 mb-3 text-center">
              Live with {bandName}
            </p>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 text-center animate-fade-in-up">
              Band Performance & Events
            </h1>
            <p className="text-lg md:text-xl text-gray-600 text-center max-w-3xl mx-auto mb-8 leading-relaxed">
              Follow every headline date, festival set, and special appearance from the leading USCAPES band.
              Watch a recent performance, browse the calendar, or scan the full events list below.
            </p>
            <div className="flex justify-center mb-8">
              <a
                href="https://www.youtube.com/@uscapes.co1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 rounded-lg bg-gray-900 text-white text-sm font-medium
                         hover:bg-gray-800 transition-all duration-300 hover:shadow-lg"
              >
                Watch on YouTube
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {performanceVideos.map((video) => (
                <div
                  key={video.id}
                  className="aspect-video w-full overflow-hidden rounded-2xl shadow-sm border border-gray-100 bg-black"
                >
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              ))}
            </div>

            {nextShow && (
              <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 md:p-8 mb-12">
                <p className="text-sm font-medium uppercase tracking-wide text-gray-500 mb-2">
                  Next performance
                </p>
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-2">
                      {nextShow.title}
                    </h2>
                    <p className="text-gray-600">
                      {formatLongDate(nextShow.date)} · {nextShow.time}
                    </p>
                    <p className="text-gray-600">
                      {nextShow.venue}, {nextShow.city}
                    </p>
                  </div>
                  <span className="inline-flex self-start px-4 py-2 rounded-full bg-gray-900 text-white text-sm font-medium">
                    {nextShow.type}
                  </span>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-16">
              <div className="lg:col-span-3 bg-white border border-gray-100 rounded-2xl shadow-sm p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                  <button
                    type="button"
                    onClick={() => shiftMonth(-1)}
                    className="px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                    aria-label="Previous month"
                  >
                    ←
                  </button>
                  <h2 className="text-xl md:text-2xl font-semibold text-gray-900">{monthLabel}</h2>
                  <button
                    type="button"
                    onClick={() => shiftMonth(1)}
                    className="px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                    aria-label="Next month"
                  >
                    →
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1 mb-2">
                  {WEEKDAYS.map((day) => (
                    <div
                      key={day}
                      className="text-center text-xs font-medium uppercase tracking-wide text-gray-500 py-2"
                    >
                      {day}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {calendarDays.map((date, index) => {
                    if (!date) {
                      return <div key={`empty-${index}`} className="aspect-square" />
                    }

                    const iso = toIso(date)
                    const hasEvents = Boolean(eventsByDate[iso])
                    const isSelected = iso === selectedDate
                    const isToday = iso === todayIso

                    return (
                      <button
                        key={iso}
                        type="button"
                        onClick={() => setSelectedDate(iso)}
                        className={`aspect-square rounded-xl text-sm font-medium transition-all duration-200
                          flex flex-col items-center justify-center relative
                          ${isSelected ? 'bg-gray-900 text-white shadow-md' : 'text-gray-800 hover:bg-gray-100'}
                          ${isToday && !isSelected ? 'ring-2 ring-gray-900 ring-offset-1' : ''}
                        `}
                        aria-pressed={isSelected}
                        aria-label={`${date.toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                        })}${hasEvents ? ', has performances' : ''}`}
                      >
                        <span>{date.getDate()}</span>
                        {hasEvents && (
                          <span
                            className={`mt-1 w-1.5 h-1.5 rounded-full ${
                              isSelected ? 'bg-white' : 'bg-gray-900'
                            }`}
                          />
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="lg:col-span-2 bg-gradient-to-b from-white to-gray-50 border border-gray-100 rounded-2xl shadow-sm p-6 md:p-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-1">
                  {formatLongDate(selectedDate)}
                </h2>
                <p className="text-sm text-gray-500 mb-6">
                  {selectedEvents.length === 0
                    ? 'No performances on this day.'
                    : `${selectedEvents.length} performance${selectedEvents.length === 1 ? '' : 's'}`}
                </p>

                {selectedEvents.length === 0 ? (
                  <p className="text-gray-600 leading-relaxed">
                    Choose a highlighted date on the calendar to see venue, time, and set details.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {selectedEvents.map((event) => (
                      <article
                        key={event.id}
                        className="bg-white rounded-xl border border-gray-100 p-4"
                      >
                        <p className="text-xs font-medium uppercase tracking-wide text-gray-500 mb-1">
                          {event.type}
                        </p>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{event.title}</h3>
                        <p className="text-sm text-gray-600 mb-1">{event.time}</p>
                        <p className="text-sm text-gray-600 mb-3">
                          {event.venue}, {event.city}
                        </p>
                        <p className="text-sm text-gray-600 leading-relaxed">{event.description}</p>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div id="musical-events">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Musical Events</h2>
                  <p className="text-gray-600 mb-3">Every confirmed date for the leading band.</p>
                  <a
                    href="https://www.youtube.com/@uscapes.co1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-medium text-gray-900 hover:text-gray-700 underline underline-offset-4"
                  >
                    Watch performances on YouTube
                  </a>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'upcoming', label: 'Upcoming' },
                    { id: 'past', label: 'Past' },
                    { id: 'all', label: 'All' },
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setFilter(option.id)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        filter === option.id
                          ? 'bg-gray-900 text-white'
                          : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredEvents.length === 0 ? (
                <p className="text-gray-600">No events in this view yet.</p>
              ) : (
                <ul className="space-y-4">
                  {filteredEvents.map((event) => {
                    const isPast = parseDate(event.date) < today
                    return (
                      <li key={event.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedDate(event.date)
                            setVisibleMonth(new Date(parseDate(event.date).getFullYear(), parseDate(event.date).getMonth(), 1))
                            document.getElementById('band-performances')?.scrollIntoView({
                              behavior: 'smooth',
                              block: 'start',
                            })
                          }}
                          className="w-full text-left bg-white border border-gray-100 rounded-2xl p-6 shadow-sm
                                   hover:shadow-lg hover:border-gray-200 transition-all duration-300"
                        >
                          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                            <div>
                              <div className="flex flex-wrap items-center gap-2 mb-2">
                                <span className="text-xs font-medium uppercase tracking-wide text-gray-500">
                                  {event.type}
                                </span>
                                {isPast && (
                                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                                    Past
                                  </span>
                                )}
                              </div>
                              <h3 className="text-xl font-semibold text-gray-900 mb-1">{event.title}</h3>
                              <p className="text-gray-600">{event.description}</p>
                            </div>
                            <div className="md:text-right shrink-0">
                              <p className="font-medium text-gray-900">{formatLongDate(event.date)}</p>
                              <p className="text-sm text-gray-600">{event.time}</p>
                              <p className="text-sm text-gray-600 mt-1">
                                {event.venue}
                                <br />
                                {event.city}
                              </p>
                            </div>
                          </div>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              )}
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

export default BandPerformances
