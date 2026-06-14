import { useEffect, useId, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useTheme } from '../../hooks/useTheme'

export const NAV_ITEMS = [
  { to: '/', label: 'Inicio', end: true as const },
  { to: '/agenda', label: 'Agenda' },
  { to: '/mapa-suenos', label: 'Mapa de sueños' },
  { to: '/blog', label: 'Blog' },
  { to: '/inspiracion', label: 'Inspiración' },
  { to: '/frases', label: 'Frases' },
  { to: '/descubrir', label: 'Descubrir' },
  { to: '/roadmap', label: 'Roadmap' },
] as const

export function SiteHeader() {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const drawerId = useId()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.classList.toggle('nav-drawer-open', menuOpen)
    return () => document.body.classList.remove('nav-drawer-open')
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <>
      <header className="site-header">
        <NavLink to="/" className="site-brand">
          <div className="site-brand-icon" aria-hidden="true" />
          <span className="site-logo">ViajecitosCheck</span>
        </NavLink>

        <nav className="site-nav" aria-label="Menú principal">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={'end' in item ? item.end : undefined}
              className={({ isActive }) => (isActive ? 'active' : undefined)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <button type="button" className="header-chip-btn header-chip-btn--theme" onClick={toggleTheme} title="Cambiar tema">
            {theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
          </button>
          <div className="user-badge">
            <div className="user-avatar" aria-hidden="true">
              L
            </div>
            <span className="user-name">Laura</span>
          </div>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls={drawerId}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="nav-toggle-bars" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      <div
        className={`nav-drawer-overlay${menuOpen ? ' is-visible' : ''}`}
        aria-hidden={!menuOpen}
        onClick={() => setMenuOpen(false)}
      />

      <aside
        id={drawerId}
        className={`nav-drawer${menuOpen ? ' is-open' : ''}`}
        aria-hidden={!menuOpen}
        aria-label="Menú de navegación"
      >
        <div className="nav-drawer-head">
          <span className="nav-drawer-title">Menú</span>
          <button type="button" className="nav-drawer-close" aria-label="Cerrar menú" onClick={() => setMenuOpen(false)}>
            ×
          </button>
        </div>

        <nav className="nav-drawer-links">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={'end' in item ? item.end : undefined}
              className={({ isActive }) => `nav-drawer-link${isActive ? ' is-active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-drawer-foot">
          <button type="button" className="nav-drawer-theme" onClick={toggleTheme}>
            {theme === 'dark' ? '☀ Modo claro' : '☾ Modo oscuro'}
          </button>
          <div className="nav-drawer-user">
            <div className="user-avatar" aria-hidden="true">
              L
            </div>
            <span>Laura García</span>
          </div>
        </div>
      </aside>
    </>
  )
}
