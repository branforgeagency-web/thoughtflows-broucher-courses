import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'

export default function Navbar() {
  return (
    <header className="nav">
      <div className="nav__inner">
        <Link to="/" className="nav__brand" aria-label="ThoughtFlows — Home">
          <img src={logo} alt="ThoughtFlows Medical Coding Academy" className="nav__logo" />
        </Link>
      </div>
    </header>
  )
}
