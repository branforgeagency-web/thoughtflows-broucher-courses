import { useParams, Link, useNavigate } from 'react-router-dom'
import { getCourse, CONTACT } from '../data/courses.js'

export default function CourseDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const course = getCourse(id)

  if (!course) {
    return (
      <section className="section">
        <p>Course not found.</p>
        <Link to="/" className="btn btn--solid">← Back to courses</Link>
      </section>
    )
  }

  const waText = encodeURIComponent(
    `Hi ThoughtFlows, I'm interested in the ${course.title} (${course.code}) course. Please share the details.`
  )

  return (
    <article className="detail">
      <section className="detail__hero">
        <div className="detail__hero-inner">
          <button className="back" onClick={() => navigate(-1)} type="button">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M19 12H5M11 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to courses
          </button>
          <div className="detail__badges">
            <span className="detail__code">{course.code}</span>
            <span className="detail__chip">{course.body}</span>
            <span className="detail__chip detail__chip--soft">{course.category}</span>
          </div>
          <h1 className="detail__title">{course.title}</h1>
          <p className="detail__tagline">{course.tagline}</p>
          <div className="facts">
            <div className="fact"><span>Duration</span><strong>{course.duration}</strong></div>
            <div className="fact fact--fee"><span>Course fee</span><strong>{course.price}</strong></div>
            <div className="fact"><span>Mode</span><strong>{course.mode}</strong></div>
            <div className="fact"><span>Level</span><strong>{course.level}</strong></div>
          </div>
          {course.priceNote && <p className="detail__pricenote">{course.priceNote} · exam fee (where applicable) is separate.</p>}
        </div>
      </section>

      <div className="detail__body">
        <div className="detail__main">
          <section className="block">
            <h2>Course overview</h2>
            <p>{course.overview}</p>
          </section>

          <section className="block">
            <h2>What you&apos;ll learn</h2>
            <ul className="ticklist">
              {course.modules.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </section>

          <section className="block">
            <h2>Who it&apos;s for</h2>
            <p>{course.who}</p>
          </section>

          <section className="block">
            <h2>Career opportunities</h2>
            <div className="roles">
              {course.careers.map((r, i) => (
                <span key={i} className="role">{r}</span>
              ))}
            </div>
          </section>
        </div>

        <aside className="detail__aside">
          <div className="enquire">
            <h3>Interested in this course?</h3>
            <p>Talk to our admissions team for fees, batch dates and a free demo class.</p>
            <a className="btn btn--solid btn--block" href={`https://wa.me/${CONTACT.phoneDigits}?text=${waText}`} target="_blank" rel="noreferrer">
              💬 Enquire on WhatsApp
            </a>
            <a className="btn btn--outline btn--block" href={`tel:${CONTACT.phoneDigits}`}>
              📞 {CONTACT.phone}
            </a>
            <a className="btn btn--outline btn--block" href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(course.title + ' enquiry')}`}>
              ✉️ Email us
            </a>
          </div>
        </aside>
      </div>
    </article>
  )
}
