import { Link } from 'react-router-dom'
import { courses, categories } from '../data/courses.js'
import HomeView from '../components/HomeView.jsx'

const CourseLink = ({ id, className, style, children }) => (
  <Link to={`/course/${id}`} className={className} style={style}>{children}</Link>
)

export default function Home() {
  return <HomeView courses={courses} categories={categories} CourseLink={CourseLink} />
}
