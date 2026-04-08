import { useState } from 'react'
import styles from './Header.module.css'

const NAV_LINKS = [
  { label: 'Início', href: '#hero' },
  { label: 'Produtos', href: '#products' },
  { label: 'Promoções', href: '#promos' },
  { label: 'Categorias', href: '#categories' },
  { label: 'Contato', href: '#footer' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartCount] = useState(0)

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <a href="#hero" className={styles.logo}>
          <span className={styles.logoIcon}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <polygon points="14,2 26,8 26,20 14,26 2,20 2,8" stroke="#00e5ff" strokeWidth="1.5" fill="rgba(0,229,255,0.08)" />
              <polygon points="14,7 21,11 21,17 14,21 7,17 7,11" fill="rgba(0,229,255,0.2)" stroke="#00e5ff" strokeWidth="1" />
              <circle cx="14" cy="14" r="3" fill="#00e5ff" />
            </svg>
          </span>
          <span className={styles.logoText}>
            NEXUS<span className={styles.logoSub}>HARDWARE</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className={styles.nav}>
          {NAV_LINKS.map(link => (
            <a key={link.label} href={link.href} className={styles.navLink}>
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className={styles.actions}>
          <button className={styles.iconBtn} aria-label="Buscar">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </button>
          <button className={styles.cartBtn} aria-label="Carrinho">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
          </button>

          {/* Hamburger */}
          <button
            className={`${styles.hamburger} ${menuOpen ? styles.active : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Menu"
          >
            <span/><span/><span/>
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <div className={`${styles.mobileNav} ${menuOpen ? styles.mobileNavOpen : ''}`}>
        {NAV_LINKS.map(link => (
          <a key={link.label} href={link.href} className={styles.mobileLink} onClick={() => setMenuOpen(false)}>
            {link.label}
          </a>
        ))}
      </div>
    </header>
  )
}
