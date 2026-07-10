import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useScrollSpy } from '../../hooks/useScrollSpy'

const NAV_ITEMS = [
  { id: 'projects', label: 'Projects' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const activeSection = useScrollSpy(NAV_ITEMS.map((n) => n.id))
  const [menuOpen, setMenuOpen] = useState(false)

  const handleClick = (id: string) => {
    setMenuOpen(false)
    if (isHome) {
      const el = document.getElementById(id)
      el?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center px-6 md:px-8"
      style={{ background: 'rgba(10, 14, 23, 0.85)', backdropFilter: 'blur(12px)' }}
    >
      <Link to="/" className="text-[15px] font-semibold tracking-tight text-text-primary hover:text-accent transition-colors">
        Portfolio
      </Link>

      <div className="flex-1" />

      {/* Desktop nav */}
      <div className="hidden md:flex items-center gap-6">
        {NAV_ITEMS.map((item) => {
          const isActive = isHome && activeSection === item.id
          return isHome ? (
            <button
              key={item.id}
              onClick={() => handleClick(item.id)}
              className={`text-[13px] font-medium transition-colors ${
                isActive ? 'text-accent' : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {item.label}
            </button>
          ) : (
            <Link
              key={item.id}
              to={`/#${item.id}`}
              className="text-[13px] font-medium text-text-secondary hover:text-text-primary transition-colors"
            >
              {item.label}
            </Link>
          )
        })}
      </div>

      {/* Hamburger button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden flex items-center text-text-secondary hover:text-text-primary transition-colors"
        aria-label="Toggle menu"
      >
        {menuOpen ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-14 left-0 right-0 bg-bg-surface border-b border-bg-border md:hidden">
          <div className="flex flex-col px-6 py-4 gap-3">
            {NAV_ITEMS.map((item) => {
              const isActive = isHome && activeSection === item.id
              return isHome ? (
                <button
                  key={item.id}
                  onClick={() => handleClick(item.id)}
                  className={`text-left text-[14px] font-medium transition-colors ${
                    isActive ? 'text-accent' : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  key={item.id}
                  to={`/#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="text-[14px] font-medium text-text-secondary hover:text-text-primary transition-colors"
                >
                  {item.label}
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </nav>
  )
}
