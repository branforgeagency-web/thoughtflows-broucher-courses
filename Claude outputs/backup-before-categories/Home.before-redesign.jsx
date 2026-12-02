import { useState, useMemo } from 'react'
import { courses, categories } from '../data/courses.js'
import CourseCard from '../components/CourseCard.jsx'
import Icon from '../components/Icon.jsx'

export default function Home() {
  const [active, setActive] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return courses.filter((c) => {
      const inCat = active === 'All' || c.category === active
      const inQ = !q || `${c.code} ${c.title} ${c.body} ${c.category} ${c.tagline}`.toLowerCase().includes(q)
      return inCat && inQ
    })
  }, [active, query])

  return (
    <>
      <section className="pagehead">
        <div className="pagehead__inner">
          <span className="pagehead__eyebrow">ThoughtFlows Medical Coding Academy</span>
          <h1 className="pagehead__title">Explore Our <span className="pagehead__hl">Courses</span></h1>
          <p className="pagehead__sub">
            From beginner-friendly AMCT training to AAPC, AHIMA and international credentials —
            {' '}{courses.length}+ medical coding, billing, auditing, CDI and risk-adjustment programmes.
            Find your track and tap any course for full details, duration and fees.
          </p>
        </div>
      </section>

      <section className="section" id="courses">
        <div className="search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
            <path d="M20 20l-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            placeholder="Search a course — CPC, CCS, denials, surgery…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search courses"
          />
          {query && <button className="search__clear" onClick={() => setQuery('')} aria-label="Clear search"><Icon name="x" size={16} /></button>}
        </div>

        <div className="selectwrap">
          <select
            className="catselect"
            value={active}
            onChange={(e) => setActive(e.target.value)}
            aria-label="Filter courses by category"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'All categories' : cat}
              </option>
            ))}
          </select>
        </div>

        <p className="result-count">{filtered.length} course{filtered.length !== 1 ? 's' : ''}</p>

        {filtered.length > 0 && active === 'All' && !query.trim() ? (
          categories.filter((cat) => cat !== 'All').map((cat) => {
            const list = filtered.filter((c) => c.category === cat)
            if (!list.length) return null
            return (
              <div className="catgroup" key={cat}>
                <h2 className="catgroup__title">{cat}<span className="catgroup__count">{list.length}</span></h2>
                <div className="grid">
                  {list.map((course) => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              </div>
            )
          })
        ) : filtered.length > 0 ? (
          <div className="grid">
            {filtered.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <p className="empty">No courses match that search. <button onClick={() => { setQuery(''); setActive('All') }}>Reset</button></p>
        )}
      </section>
    </>
  )
}
