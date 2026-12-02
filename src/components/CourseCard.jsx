import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'

// Each category gets its own accent colour + icon, so the grid feels lively.
const CAT = {
  'AAPC':                ['#0f6b78', 'award'],
  'Specialty Training':  ['#0f6b78', 'stethoscope'],
  'AHIMA':               ['#0f6b78', 'book'],
  'HIMAA':               ['#0f6b78', 'globe'],
  'AMCT Programme':      ['#0f6b78', 'graduation'],
  'Core Coding':         ['#0f6b78', 'layers'],
  'More Specialty Coding': ['#0f6b78', 'stethoscope'],
  'Inpatient & DRG':     ['#0f6b78', 'hospital'],
  'Denials & AR':        ['#0f6b78', 'refresh'],
  'Auditing & CDI':      ['#0f6b78', 'search'],
  'Risk Adjustment':     ['#0f6b78', 'chart'],
  'Billing & RCM':       ['#0f6b78', 'receipt'],
  'HIM & Credentialing': ['#0f6b78', 'folder'],
  'Home Health':         ['#0f6b78', 'home'],
  'Global Pathways':     ['#0f6b78', 'globe'],
  'Combo Courses':       ['#0f6b78', 'sparkles'],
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
  const [c, icon] = CAT[course.category] || ['#0e7382', 'graduation']
  const style = { '--c': c, '--ct': tint(c, 0.9), '--ct2': tint(c, 0.8), '--cs': rgba(c, 0.3) }

  return (
    <Link
      to={`/course/${course.id}`}
      className="card"
      style={style}
      data-code={course.code}
      aria-label={`${course.title} — view details`}
    >
      {course.popular && <span className="card__flag"><Icon name="star" size={12} /> Popular</span>}
      <div className="card__head">
        <span className="card__icon" aria-hidden="true"><Icon name={icon} size={22} /></span>
        <div className="card__ids">
          <span className="card__code">{course.code}</span>
          <span className="card__body">{course.body}</span>
        </div>
      </div>
      <h3 className="card__title">{course.title}</h3>
      <p className="card__tagline">{course.tagline}</p>
      <div className="card__meta">
        <span className="card__dur"><Icon name="clock" size={14} /> {course.duration}</span>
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
