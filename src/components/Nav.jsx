import React, { useState, useEffect } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#" className="nav-brand" aria-label="Shriram Aluminium Works home">
          <div className="nav-logo-wrap">
            <img src="/assets/logo.svg" alt="Shriram Aluminium Works logo" className="nav-logo" />
          </div>
          <div className="nav-brand-text">
            <span className="brand-main">Shriram Aluminium</span>
            <span className="brand-sub">Works</span>
          </div>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#services">Services</a>
          <a href="#powder-coating">Coating Plant</a>
          <a href="#clients">Clients</a>
          <a href="#locations">Our Works</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-ctas">
          <a href="tel:+918308185038" className="btn btn-primary">Call Now</a>
          <button className="nav-burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <svg width="22" height="14" viewBox="0 0 22 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 1H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M0 7H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M0 13H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${open ? 'open' : ''}`} role="dialog" aria-modal="true">
        <div className="mobile-menu-inner container">
          <nav className="mobile-nav">
            <a href="#services" onClick={() => setOpen(false)}>Services</a>
            <a href="#powder-coating" onClick={() => setOpen(false)}>Coating Plant</a>
            <a href="#clients" onClick={() => setOpen(false)}>Clients</a>
            <a href="#locations" onClick={() => setOpen(false)}>Our Works</a>
            <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
          </nav>
          <a href="tel:+918308185038" className="btn btn-primary mobile-cta" onClick={() => setOpen(false)}>Call Now</a>
        </div>
      </div>
    </header>
  )
}
