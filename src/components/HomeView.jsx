import { useState, useMemo } from 'react'
import Icon from './Icon.jsx'

// Landing page — mobile first. "CourseLink" is passed in so the same view works
// with React Router (src) and with the no-install preview.
// NOTE: this same code is pasted into preview-no-install.html — keep them in sync.

const CAT_STYLE = {
  'AAPC':                  ['#0f6b78', 'award',       'American Academy of Professional Coders credentials'],
  'Specialty Training':    ['#0f6b78', 'stethoscope', 'Department-level coding, from surgery to HCC'],
  'AHIMA':                 ['#0f6b78', 'book',        'American Health Information Management Association'],
  'HIMAA':                 ['#0f6b78', 'globe',       'Health Information Management Association of Australia'],
  'AMCT Programme':        ['#0f6b78', 'graduation',  'Our own programme — beginner to internship'],
  'Core Coding':           ['#0f6b78', 'layers',      'CPT, ICD-10-CM and PCS intensives'],
  'More Specialty Coding': ['#0f6b78', 'stethoscope', 'Pro-fee, facility and specialty credentials'],
  'Inpatient & DRG':       ['#0f6b78', 'hospital',    'Inpatient coding and DRG tracks'],
  'Denials & AR':          ['#0f6b78', 'refresh',     'Denial management and accounts receivable'],
  'Auditing & CDI':        ['#0f6b78', 'search',      'Audit and clinical documentation integrity'],
  'Risk Adjustment':       ['#0f6b78', 'chart',       'HCC and risk adjustment coding'],
  'Billing & RCM':         ['#0f6b78', 'receipt',     'Billing, revenue cycle and practice management'],
  'Home Health':           ['#0f6b78', 'home',        'Home health coding credentials'],
  'Global Pathways':       ['#0f6b78', 'globe',       'International and AI-assisted coding'],
  'Combo Courses':         ['#0f6b78', 'sparkles',    'Two credentials, one programme'],
}
const catStyle = (c) => CAT_STYLE[c] || ['#0e7382', 'graduation', '']

function CourseRow({ course, index, CourseLink }) {
  const [color] = catStyle(course.category)
  return (
    <CourseLink id={course.id} className="lp-row" style={{ '--c': color }}>
      <span className="lp-row__n" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      <span className="lp-row__main">
        <span className="lp-row__top">
          <span className="lp-row__code">{course.code}</span>
          <span className="lp-row__body">{course.body}</span>
          {course.popular && <span className="lp-row__pop"><Icon name="star" size={11} /> Popular</span>}
        </span>
        <span className="lp-row__title">{course.title}</span>
        <span className="lp-row__meta">
          {course.duration !== course.price && <span><Icon name="clock" size={13} /> {course.duration}</span>}
          <span className="lp-row__price">{course.price}</span>
        </span>
      </span>
      <span className="lp-row__go" aria-hidden="true"><Icon name="chevronRight" size={18} /></span>
    </CourseLink>
  )
}

export default function HomeView({ courses, categories, CourseLink }) {
  const [active, setActive] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return courses.filter((c) => {
      const inCat = active === 'All' || c.category === active
      const inQ = !q || `${c.code} ${c.title} ${c.body} ${c.category} ${c.tagline}`.toLowerCase().includes(q)
      return inCat && inQ
    })
  }, [courses, active, query])

  const cats = categories.filter((c) => c !== 'All')
  const count = (cat) => courses.filter((c) => c.category === cat).length
  const groups = (active === 'All' && !query.trim() ? cats : [active === 'All' ? null : active])
    .map((cat) => ({ cat, list: cat ? filtered.filter((c) => c.category === cat) : filtered }))
    .filter((g) => g.list.length)

  const pick = (cat) => {
    setActive(cat)
    const el = document.getElementById('lp-list')
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 128, behavior: 'smooth' })
    setTimeout(() => {
      const tab = document.querySelector('.lp-tab.is-on')
      const bar = document.querySelector('.lp-tabs__scroll')
      if (tab && bar) bar.scrollTo({ left: tab.offsetLeft - bar.clientWidth / 2 + tab.clientWidth / 2, behavior: 'smooth' })
    }, 60)
  }

  return (
    <div className="lp">
      {/* ---------- HERO ---------- */}
      <section className="lp-hero">
        <div className="lp-hero__rings" aria-hidden="true"><i /><i /><i /></div>
        <div className="lp-wrap">
          <span className="lp-kicker">ThoughtFlows Medical Coding Academy</span>
          <h1 className="lp-h1">Explore all our <span className="lp-mark">medical coding</span> courses</h1>
          <p className="lp-lead">From AAPC, AHIMA and HIMAA certifications to specialty training and our own AMCT programme — choose a course to see its syllabus, duration and fee.</p>

          <div className="lp-nums">
            <div className="lp-num"><strong>{courses.length}</strong><span>courses</span></div>
            <div className="lp-num"><strong>{cats.length}</strong><span>categories</span></div>
            <div className="lp-num"><strong>14</strong><span>branches</span></div>
          </div>

          <label className="lp-search">
            <Icon name="search" size={19} />
            <input type="search" placeholder="Search CPC, CCS, surgery, denials…" value={query}
              onChange={(e) => { setQuery(e.target.value); setActive('All') }} aria-label="Search courses" />
            {query && <button type="button" className="lp-search__x" onClick={() => setQuery('')} aria-label="Clear search"><Icon name="x" size={16} /></button>}
          </label>
        </div>
      </section>

      {/* ---------- BODY SHORTCUTS (main 4) ---------- */}
      <section className="lp-wrap lp-bodies">
        {cats.slice(0, 4).map((cat) => {
          const [color, icon, desc] = catStyle(cat)
          return (
            <button key={cat} type="button" className="lp-body" style={{ '--c': color }} onClick={() => pick(cat)}>
              <span className="lp-body__ico"><Icon name={icon} size={20} /></span>
              <span className="lp-body__name">{cat}</span>
              <span className="lp-body__count">{count(cat)}</span>
              <span className="lp-body__desc">{desc}</span>
            </button>
          )
        })}
      </section>

      {/* ---------- CATEGORY TABS ---------- */}
      <nav className="lp-tabs" aria-label="Course categories">
        <div className="lp-tabs__scroll">
          {['All', ...cats].map((cat) => (
            <button key={cat} type="button" className={`lp-tab${active === cat ? ' is-on' : ''}`} onClick={() => pick(cat)}>
              {cat === 'All' ? 'All' : cat}<em>{cat === 'All' ? courses.length : count(cat)}</em>
            </button>
          ))}
        </div>
      </nav>

      {/* ---------- LIST ---------- */}
      <section className="lp-wrap lp-list" id="lp-list">
        {(query.trim() || active !== 'All') && (
          <p className="lp-found"><strong>{filtered.length}</strong> course{filtered.length !== 1 ? 's' : ''} found
            <button type="button" onClick={() => { setQuery(''); setActive('All') }}>Show all</button></p>
        )}

        {groups.length === 0 && (
          <p className="lp-empty">No course matches “{query}”. <button type="button" onClick={() => { setQuery(''); setActive('All') }}>Show all courses</button></p>
        )}

        {groups.map(({ cat, list }) => {
          const [color, icon, desc] = catStyle(cat)
          return (
            <div key={cat || 'results'} className="lp-group" style={{ '--c': color }}>
              {cat && (
                <header className="lp-group__head">
                  <span className="lp-group__ghost" aria-hidden="true">{cat}</span>
                  <span className="lp-group__ico"><Icon name={icon} size={20} /></span>
                  <div>
                    <h2 className="lp-group__name">{cat}</h2>
                    {desc && <p className="lp-group__desc">{desc}</p>}
                  </div>
                  <span className="lp-group__count"><strong>{list.length}</strong>courses</span>
                </header>
              )}
              <div className="lp-rows">
                {list.map((c, i) => <CourseRow key={c.id} course={c} index={i} CourseLink={CourseLink} />)}
              </div>
            </div>
          )
        })}
      </section>
    </div>
  )
}
