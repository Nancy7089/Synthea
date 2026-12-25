import { useEffect, useState } from 'react'
import { FEATURES, NAV_LINKS } from '../config/features.ts'
import ComingSoonTooltip from './ComingSoonTooltip'
import './Header.css'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a href="#top" className="site-brand" aria-label="Synthea, back to top">
          Synthea
        </a>

        <button
          type="button"
          className="site-header__menu-btn"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="site-header__menu-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        <nav
          id="primary-navigation"
          className={`site-nav ${menuOpen ? 'is-open' : ''}`.trim()}
          aria-label="Primary"
        >
          <ul className="site-nav__list">
            {NAV_LINKS.map((link) => {
              const isEnabled = Boolean(FEATURES[link.id])

              return (
                <li key={link.id} className="site-nav__item">
                  {isEnabled ? (
                    <a
                      href={link.href}
                      className="site-nav__link"
                      onClick={() => setMenuOpen(false)}
                      {...(link.external
                        ? { target: '_blank', rel: 'noreferrer' }
                        : undefined)}
                    >
                      {link.label}
                    </a>
                  ) : (
                    <ComingSoonTooltip label="Coming soon" placement="bottom">
                      {({ disabledProps }) => (
                        <a
                          href={link.href}
                          className="site-nav__link coming-soon-trigger"
                          {...disabledProps}
                        >
                          {link.label}
                        </a>
                      )}
                    </ComingSoonTooltip>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
