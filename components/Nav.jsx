'use client'
import { useState, useEffect } from 'react'

function openModal() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-preorder-modal'))
  }
}

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)

  function toggleMenu() {
    const next = !menuOpen
    setMenuOpen(next)
    document.body.style.overflow = next ? 'hidden' : ''
  }

  function closeMenu() {
    setMenuOpen(false)
    document.body.style.overflow = ''
  }

  useEffect(() => {
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <nav id="main-nav">
      <a href="#home" className="nav-logo">
        <img src="/images/webahrainlogo.png" alt="WEBahrain" className="nav-logo-img" />
      </a>
      <button
        className={`nav-toggle${menuOpen ? ' open' : ''}`}
        id="nav-toggle"
        aria-label="Open menu"
        aria-expanded={menuOpen}
        onClick={toggleMenu}
      >
        <span></span><span></span><span></span>
      </button>
      <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="nav-links">
        <li><a href="#portfolio" className="nav-link-item" onClick={closeMenu}>Portfolio</a></li>
        <li><a href="#pricing" className="nav-link-item" onClick={closeMenu}>Pricing</a></li>
        <li><a href="#about" className="nav-link-item" onClick={closeMenu}>About</a></li>
        <li>
          <button
            onClick={() => { closeMenu(); openModal(); }}
            className="nav-cta"
            style={{ background: 'none', border: 'none', cursor: 'pointer', width: '100%' }}
          >
            Pre-order
          </button>
        </li>
        <li>
          <a href="https://wa.me/97333559777" target="_blank" rel="noopener" className="nav-cta">
            Get in touch
          </a>
        </li>
      </ul>
    </nav>
  )
}
