// Mobile-first course page. Works for every course:
// - if the course has a rich "page" object (like CPC) it renders every section from it
// - otherwise it builds the page from overview / modules / who / careers
// NOTE: this same function is pasted into preview-no-install.html — keep them in sync.
import { useState } from 'react'
import Icon from './Icon.jsx'

export default function CourseDetailView({ course, onBack, contact, brochureHref }) {
  const pg = course.page || null
  const [feat, setFeat] = useState(0)
  const waText = encodeURIComponent(`Hi ThoughtFlows, I'm interested in the ${course.title} (${course.code}) course. Please share the details.`)
  const waLink = `https://wa.me/${contact.phoneDigits}?text=${waText}`
  const brochureProps = { href: brochureHref, download: true }

  const jump = (id) => {
    const el = document.getElementById(id)
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 120, behavior: 'smooth' })
  }

  // arrow navigation for the swipeable "Why choose" cards
  const slide = (dir) => {
    const t = document.getElementById('cd-why-track')
    if (!t) return
    const card = t.querySelector('.cd-whycard')
    const step = card ? card.getBoundingClientRect().width + 12 : t.clientWidth * 0.8
    t.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  // "45 days" -> ["45", "days"], "₹15,000" -> ["₹15,000", ""], "On request" -> ["On request", ""]
  const splitNum = (v) => {
    const m = String(v || '').match(/^(₹?\s?[\d,.]+)\s*(.*)$/)
    return m ? [m[1], m[2]] : [v, '']
  }

  const isNum = (v) => /^₹?\s?[\d,.]+/.test(String(v || ''))

  const nav = [
    ['cd-overview', 'Overview'],
    pg && pg.training && ['cd-training', 'Training'],
    pg && pg.exam && ['cd-exam', 'Exam'],
    ['cd-modules', 'Modules'],
    pg && pg.features && ['cd-features', 'Features'],
    ['cd-who', 'Who can apply'],
    ['cd-brochure', 'Brochure'],
  ].filter(Boolean)

  const modules = pg ? pg.modules : course.modules.map((m) => ({ title: m }))
  const Tick = () => <span className="cd-tick" aria-hidden="true"><Icon name="check" size={13} /></span>

  return (
    <article className="cd">
      {/* ---------- HERO ---------- */}
      <section className="cd-hero">
        <div className="cd-hero__glow" aria-hidden="true" />
        <div className="cd-wrap">
          <button className="cd-back" onClick={onBack} type="button"><Icon name="arrowLeft" size={16} /> All courses</button>
          <div className="cd-badges">
            <span className="cd-code">{course.code}</span>
            <span className="cd-chip">{course.body}</span>
            {course.category !== course.body && <span className="cd-chip cd-chip--soft">{course.category}</span>}
          </div>
          <h1 className="cd-title">{course.title}</h1>
          <p className="cd-sub">{pg && pg.subtitle ? pg.subtitle : course.tagline}</p>
          <div className="cd-figs">
            <div className="cd-fig">
              <span className="cd-fig__lbl"><Icon name="clock" size={14} /> Duration</span>
              <div className={`cd-fig__val${isNum(course.duration) ? '' : ' cd-fig__val--text'}`}>{splitNum(course.duration)[0]}<small>{splitNum(course.duration)[1]}</small></div>
            </div>
            <div className="cd-fig cd-fig--fee">
              <span className="cd-fig__lbl"><Icon name="wallet" size={14} /> Course fee</span>
              <div className={`cd-fig__val${isNum(course.price) ? '' : ' cd-fig__val--text'}`}>{splitNum(course.price)[0]}<small>{splitNum(course.price)[1]}</small></div>
            </div>
          </div>
          <div className="cd-meta">
            <span><Icon name="monitor" size={15} /> {course.mode}</span>
            <i className="cd-meta__dot" aria-hidden="true" />
            <span><Icon name="trending" size={15} /> {course.level}</span>
          </div>
          {course.priceNote && <p className="cd-pricenote">{course.priceNote} · exam fee (where applicable) is separate.</p>}
          <div className="cd-hero__ctas">
            <a className="cd-btn cd-btn--accent" {...brochureProps}><Icon name="download" /> Download Brochure</a>
            <a className="cd-btn cd-btn--glass" href={waLink} target="_blank" rel="noreferrer"><Icon name="message" /> Enquire now</a>
          </div>
        </div>
      </section>

      {/* ---------- SECTION NAV ---------- */}
      <nav className="cd-tabs" aria-label="Page sections">
        <div className="cd-tabs__scroll">
          {nav.map(([id, label]) => (
            <button key={id} type="button" className="cd-tab" onClick={() => jump(id)}>{label}</button>
          ))}
        </div>
      </nav>

      <div className="cd-wrap cd-layout">
        <div className="cd-main">
          {/* OVERVIEW */}
          <section className="cd-sec" id="cd-overview">
            <h2 className="cd-h2"><span className="cd-h2__ico"><Icon name="book" size={20} /></span>{pg ? `What is ${course.code}?` : 'Course overview'}</h2>
            {(pg ? pg.whatIs : [course.overview]).map((t, i) => <p key={i} className="cd-p">{t}</p>)}

            {pg && pg.about && (
              <div className="cd-card cd-card--tint">
                <h3 className="cd-h3">{pg.about.title}</h3>
                <p className="cd-p">{pg.about.text}</p>
                <div className="cd-pills">{pg.about.items.map((x, i) => <span key={i} className="cd-pill">{x}</span>)}</div>
              </div>
            )}
            {pg && pg.roles && (
              <div className="cd-card">
                <h3 className="cd-h3">{pg.roles.title}</h3>
                <ul className="cd-list">{pg.roles.items.map((x, i) => <li key={i}><Tick />{x}</li>)}</ul>
              </div>
            )}
          </section>

          {/* TRAINING */}
          {pg && pg.training && (() => {
            const get = (k) => (pg.training.find((t) => t.label.toLowerCase().includes(k)) || {}).value || ''
            const cls = get('class'), batch = get('batch'), dur = get('duration'), lang = get('language')
            const [durNum, durUnit] = splitNum(dur)
            const batches = batch.split(' · ')
            const days = [['M', 0], ['T', 0], ['W', 0], ['T', 0], ['F', 0], ['S', 1], ['S', 1]]
            return (
              <section className="cd-sec" id="cd-training">
                <h2 className="cd-h2"><span className="cd-h2__ico"><Icon name="calendar" size={20} /></span>Training Details</h2>
                <div className="cd-train">
                  <div className="cd-train__top">
                    <div className="cd-train__dur">
                      <span className="cd-train__lbl">Duration</span>
                      <div><strong>{durNum}</strong><em>{durUnit}</em></div>
                    </div>
                    <div className="cd-train__lang">
                      <span className="cd-train__lbl">Language</span>
                      <div><Icon name="languages" size={22} /><b>{lang}</b></div>
                    </div>
                  </div>

                  <div className="cd-train__batch">
                    <span className="cd-train__lbl">Batch Options</span>
                    <div className="cd-week" aria-hidden="true">
                      {days.map(([d, w], i) => <span key={i} className={w ? 'is-we' : 'is-wd'}>{d}</span>)}
                    </div>
                    <div className="cd-week__legend">
                      {batches.map((b, i) => <span key={i} className={i ? 'is-we' : 'is-wd'}><i />{b}</span>)}
                    </div>
                  </div>

                  <div className="cd-train__cls">
                    <span className="cd-train__lbl">Class Types</span>
                    <div className="cd-split">
                      <span><Icon name="laptop" size={20} />Online</span>
                      <i>&amp;</i>
                      <span><Icon name="building" size={20} />Offline</span>
                    </div>
                    <p className="cd-train__note">{cls}</p>
                  </div>
                </div>
              </section>
            )
          })()}

          {/* EXAM */}
          {pg && pg.exam && (() => {
            const get = (k) => pg.exam.find((e) => e.label.toLowerCase().includes(k)) || { label: '', value: '' }
            const dur = get('duration'), fmt = get('format'), pass = get('pass')
            const pct = parseInt((pass.value.match(/(\d+)\s*%/) || [])[1] || '0', 10)
            const qs = parseInt((fmt.value.match(/(\d+)/) || [])[1] || '0', 10)
            const need = Math.round((qs * pct) / 100)
            const [durN, durU] = splitNum(dur.value)
            const [fmtN, fmtU] = splitNum(fmt.value)
            const R = 52, C = 2 * Math.PI * R
            return (
              <section className="cd-sec" id="cd-exam">
                <h2 className="cd-h2"><span className="cd-h2__ico"><Icon name="clipboard" size={20} /></span>{course.code} Exam Overview</h2>
                <div className="cd-exam">
                  <div className="cd-exam__ring">
                    <svg viewBox="0 0 130 130" aria-hidden="true">
                      <defs>
                        <linearGradient id="cdRingGrad" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#0f6b78" /><stop offset="100%" stopColor="#0f6b78" />
                        </linearGradient>
                      </defs>
                      <circle cx="65" cy="65" r={R} className="cd-exam__track" />
                      <circle cx="65" cy="65" r={R} className="cd-exam__arc" stroke="url(#cdRingGrad)"
                        strokeDasharray={`${(C * pct) / 100} ${C}`} transform="rotate(-90 65 65)" />
                    </svg>
                    <div className="cd-exam__center">
                      <strong>{pct}<small>%</small></strong>
                      <span>{pass.value.replace(/^\s*\d+\s*%\s*/, '')}</span>
                    </div>
                    <span className="cd-exam__lbl">{pass.label}</span>
                  </div>

                  <div className="cd-exam__figs">
                    <div className="cd-exam__fig">
                      <span className="cd-exam__ico"><Icon name="clock" size={18} /></span>
                      <div><strong>{durN}</strong><em>{durU}</em></div>
                      <span className="cd-exam__lbl">{dur.label}</span>
                    </div>
                    <div className="cd-exam__fig">
                      <span className="cd-exam__ico"><Icon name="fileCheck" size={18} /></span>
                      <div><strong>{fmtN}</strong><em>{fmtU}</em></div>
                      <span className="cd-exam__lbl">{fmt.label}</span>
                    </div>
                  </div>

                  {qs > 0 && qs <= 200 && pct > 0 && (
                    <div className="cd-exam__dots">
                      <div className="cd-dots" aria-hidden="true">
                        {Array.from({ length: qs }, (_, i) => <i key={i} className={i < need ? 'on' : ''} />)}
                      </div>
                      <p><b>{need}</b> of <b>{qs}</b> questions correct to reach the {pct}% pass mark</p>
                    </div>
                  )}
                </div>
              </section>
            )
          })()}

          {/* WHY CHOOSE */}
          {pg && pg.whyChoose && (
            <section className="cd-sec">
              <h2 className="cd-h2"><span className="cd-h2__ico"><Icon name="award" size={20} /></span>{pg.whyChoose.title}</h2>
              <div className="cd-carousel">
              <button type="button" className="cd-arrow cd-arrow--prev" aria-label="Previous" onClick={() => slide(-1)}><Icon name="chevronLeft" size={20} /></button>
              <button type="button" className="cd-arrow cd-arrow--next" aria-label="Next" onClick={() => slide(1)}><Icon name="chevronRight" size={20} /></button>
              <div className="cd-why" id="cd-why-track">
                {pg.whyChoose.items.map((w, i) => (
                  <div key={i} className="cd-whycard">
                    <span className="cd-whycard__n">{String(i + 1).padStart(2, '0')}</span>
                    <h3>{w.title}</h3>
                    <p>{w.text}</p>
                  </div>
                ))}
              </div>
              </div>
            </section>
          )}

          {/* MODULES */}
          <section className="cd-sec" id="cd-modules">
            <h2 className="cd-h2"><span className="cd-h2__ico"><Icon name="layers" size={20} /></span>{pg ? `${course.code} Training Modules` : "What you'll learn"}</h2>
            <div className="cd-timeline">
              {modules.map((m, i) => m.items ? (
                <details key={i} className="cd-acc cd-acc--mod" open={i === 0}>
                  <summary><span className="cd-num">{i + 1}</span><span className="cd-acc__t">{m.title}</span><span className="cd-acc__i" aria-hidden="true"><Icon name="plus" size={16} /></span></summary>
                  <div className="cd-acc__body">
                    {m.intro && <p className="cd-p">{m.intro}</p>}
                    <ul className="cd-list">{m.items.map((x, j) => <li key={j}><Tick />{x}</li>)}</ul>
                    {m.outro && <p className="cd-note">{m.outro}</p>}
                  </div>
                </details>
              ) : (
                <div key={i} className="cd-modrow"><span className="cd-num">{i + 1}</span><span>{m.title}</span></div>
              ))}
            </div>
          </section>

          {/* FEATURES */}
          {pg && pg.features && (() => {
            const COLORS = ['#0f6b78', '#0f6b78', '#0f6b78', '#0f6b78']
            const ICONS = ['video', 'fileCheck', 'library', 'briefcase']
            const f = pg.features[feat] || pg.features[0]
            const n = pg.features.length
            return (
              <section className="cd-sec" id="cd-features">
                <h2 className="cd-h2"><span className="cd-h2__ico"><Icon name="star" size={20} /></span>Course Features</h2>
                <div className="cd-fx" style={{ '--fc': COLORS[feat % 4] }}>
                  <div className="cd-fx__tabs" role="tablist">
                    {pg.features.map((x, i) => (
                      <button key={i} type="button" role="tab" aria-selected={feat === i}
                        className={`cd-fx__tab${feat === i ? ' is-on' : ''}`} style={{ '--tc': COLORS[i % 4] }} onClick={() => setFeat(i)}>
                        <span className="cd-fx__tabico"><Icon name={ICONS[i % 4]} size={20} /></span>
                        <span className="cd-fx__tabtxt">{x.title}</span>
                      </button>
                    ))}
                  </div>

                  <div className="cd-fx__panel" key={feat}>
                    <span className="cd-fx__ghost" aria-hidden="true">{String(feat + 1).padStart(2, '0')}</span>
                    <div className="cd-fx__head">
                      <span className="cd-fx__badge"><Icon name={ICONS[feat % 4]} size={26} /></span>
                      <div>
                        <span className="cd-fx__step">Feature {feat + 1} of {n}</span>
                        <h3 className="cd-fx__title">{f.title}</h3>
                      </div>
                    </div>
                    <p className="cd-fx__intro">{f.intro}</p>
                    <ol className="cd-fx__list">
                      {f.items.map((x, j) => {
                        if (x.startsWith('— ')) return <li key={j} className="cd-fx__sub">{x.slice(2)}</li>
                        const k = x.indexOf(':')
                        return (
                          <li key={j} className="cd-fx__item">
                            {k > 0 ? <><b>{x.slice(0, k + 1)}</b>{x.slice(k + 1)}</> : x}
                          </li>
                        )
                      })}
                    </ol>
                    <div className="cd-fx__nav">
                      <button type="button" aria-label="Previous feature" onClick={() => setFeat((feat - 1 + n) % n)}><Icon name="chevronLeft" size={18} /></button>
                      <span className="cd-fx__dots">{pg.features.map((_, i) => <i key={i} className={i === feat ? 'on' : ''} />)}</span>
                      <button type="button" aria-label="Next feature" onClick={() => setFeat((feat + 1) % n)}><Icon name="chevronRight" size={18} /></button>
                    </div>
                  </div>
                </div>
              </section>
            )
          })()}
          {/* WHO */}
          <section className="cd-sec" id="cd-who">
            <h2 className="cd-h2"><span className="cd-h2__ico"><Icon name="users" size={20} /></span>{pg && pg.whoCanApply ? pg.whoCanApply.title : "Who it's for"}</h2>
            {pg && pg.whoCanApply ? (
              <div className="cd-who">
                {pg.whoCanApply.items.map((w, i) => (
                  <div key={i} className="cd-whocard">
                    <span className="cd-whocard__ico"><Icon name={['target', 'stethoscope', 'graduation', 'laptop'][i % 4]} size={22} /></span>
                    <div><h3>{w.title}</h3><p>{w.text}</p></div>
                  </div>
                ))}
              </div>
            ) : (
              <>
                <p className="cd-p">{course.who}</p>
                {course.careers && (
                  <div className="cd-card">
                    <h3 className="cd-h3">Career opportunities</h3>
                    <div className="cd-pills">{course.careers.map((r, i) => <span key={i} className="cd-pill">{r}</span>)}</div>
                  </div>
                )}
              </>
            )}
          </section>

          {/* BROCHURE */}
          <section className="cd-sec" id="cd-brochure">
            <div className="cd-brochure">
              <div className="cd-brochure__doc" aria-hidden="true">
                <span className="cd-brochure__fold" />
                <strong>{course.code}</strong>
                <small>BROCHURE</small>
              </div>
              <div className="cd-brochure__txt">
                <h2>{course.title} Brochure</h2>
                <p>Syllabus, duration, batch options and fee details in one file — save it or share it.</p>
                <a className="cd-btn cd-btn--accent" {...brochureProps}><Icon name="download" /> Download Brochure</a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </article>
  )
}
