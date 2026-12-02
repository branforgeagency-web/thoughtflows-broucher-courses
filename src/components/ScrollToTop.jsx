import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Scrolls to top whenever the route changes (so opening a course starts at the top).
export default function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}
