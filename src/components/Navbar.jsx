import { useState } from "react"
import "../styles/Navbar.css"
import { useActiveSection } from "../hooks/useActiveSection"

const navLinks = [
  { id: "features", label: "Features" },
  { id: "about",    label: "About" },
  { id: "security", label: "Security" },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(navLinks.map(l => l.id))

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <a href="#" className="navbar-logo text-gradient">CRED</a>

        <ul className="navbar-links">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} className={active === id ? "active" : ""}>{label}</a>
            </li>
          ))}
        </ul>

        <div className="navbar-actions">
          <button className="navbar-btn">Download App</button>
          <button
            className={`navbar-hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`navbar-mobile ${menuOpen ? "open" : ""}`}>
        {navLinks.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className={active === id ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  )
}
