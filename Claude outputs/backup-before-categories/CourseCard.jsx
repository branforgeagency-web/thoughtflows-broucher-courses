import { Link } from 'react-router-dom'

// Each category gets its own accent colour + icon, so the grid feels lively.
const CAT = {
  'AMCT Programme':      ['#0e7382', '🎓'],
  'Core Coding':         ['#2563eb', '🧩'],
  'Specialty Coding':    ['#7c3aed', '🩺'],
  'Inpatient & DRG':     ['#4f46e5', '🏥'],
  'Denials & AR':        ['#e11d48', '🔁'],
  'Auditing & CDI':      ['#d97706', '🔍'],
  'Risk Adjustment':     ['#059669', '📊'],
  'Billing & RCM':       ['#0891b2', '🧾'],
  'HIM & Credentialing': ['#475569', '🗂️'],
  'Home Health':         ['#16a34a', '🏠'],
  'Global Pathways':     ['#9333ea', '🌍'],
  'Combo Courses':       ['#ea580c', '✨'],
}

// light tint of a hex colour (mix toward white)
function tint(hex, amt = 0.88) {
  const n = parseInt(hex.slice(1), 16)
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
  r = Math.round(r + (255 - r) * amt)
  g = Math.round(g + (255 - g) * amt)
  b = Math.round(b + (255 - b) * amt)
  return `rgb(${r}, ${g}, ${b})`
}
// translucent version of a hex colour (for the coloured glow)
function rgba(hex, a) {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`
}

export default function CourseCard({ course }) {
  const [c, icon] = CAT[course.category] || ['#0e7382', '🎓']
  const style = { '--c': c, '--ct': tint(c, 0.9), '--ct2': tint(c, 0.8), '--cs': rgba(c, 0.3) }

  return (
    <Link
      to={`/course/${course.id}`}
      className="card"
      style={style}
      data-code={course.code}
      aria-label={`${course.title} — view details`}
    >
      {course.popular && <span className="card__flag">★ Popular</span>}
      <div className="card__head">
        <span className="card__icon" aria-hidden="true">{icon}</span>
        <div className="card__ids">
          <span className="card__code">{course.code}</span>
          <span className="card__body">{course.body}</span>
        </div>
      </div>
      <h3 className="card__title">{course.title}</h3>
      <p className="card__tagline">{course.tagline}</p>
      <div className="card__meta">
        <span className="card__dur">⏱ {course.duration}</span>
        <span className="card__price">{course.price}</span>
      </div>
      <span className="card__link">
        View details
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </Link>
  )
}
