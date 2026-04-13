import { useState } from 'react'
import { AppNavLink } from '../../router/AppLink.jsx'
import './Header.css'

const NAV_SECTIONS = [
  { to: '/build', label: 'BUILD' },
  { to: '/secure', label: 'SECURE' },
  { to: '/grow', label: 'GROW' },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <button
          type="button"
          className="site-header__toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="site-header__toggle-bar" />
          <span className="site-header__toggle-bar" />
          <span className="site-header__toggle-bar" />
          <span className="visually-hidden">Menu</span>
        </button>

        <nav id="site-nav" className={`site-header__nav ${open ? 'is-open' : ''}`}>
          <AppNavLink
            to="/"
            className={({ isActive }) =>
              `site-header__link${isActive ? ' is-active' : ''}`
            }
            onClick={() => setOpen(false)}
            end
          >
            Accueil
          </AppNavLink>
          {NAV_SECTIONS.map(({ to, label }) => (
            <AppNavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `site-header__link site-header__link--section${isActive ? ' is-active' : ''}`
              }
              onClick={() => setOpen(false)}
            >
              {label}
            </AppNavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
