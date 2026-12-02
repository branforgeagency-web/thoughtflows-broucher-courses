import { useParams, Link, useNavigate } from 'react-router-dom'
import { getCourse, CONTACT, DEFAULT_BROCHURE } from '../data/courses.js'
import CourseDetailView from '../components/CourseDetailView.jsx'

export default function CourseDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const course = getCourse(id)

  if (!course) {
    return (
      <section className="section">
        <p>Course not found.</p>
        <Link to="/" className="btn btn--solid">Back to courses</Link>
      </section>
    )
  }

  // brochure files live in /public/brochures — BASE_URL keeps the link working from any folder
  const brochureHref = import.meta.env.BASE_URL + encodeURI(course.brochure || DEFAULT_BROCHURE)

  return <CourseDetailView course={course} contact={CONTACT} brochureHref={brochureHref} onBack={() => navigate('/')} />
}
