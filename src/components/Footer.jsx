import styles from './Footer.module.css'

const LINKS = {
  Loja: ['Produtos', 'Promoções', 'Lançamentos', 'Categorias', 'Marcas'],
  Suporte: ['Rastrear Pedido', 'Trocas e Devoluções', 'Garantia', 'FAQ', 'Contato'],
  Empresa: ['Sobre Nós', 'Blog', 'Trabalhe Conosco', 'Parceiros', 'Imprensa'],
}

export default function Footer() {
  return (
    <footer className={styles.footer} id="footer">
      {/* Top bar */}
      <div className={styles.newsletter}>
        <div className={`container ${styles.newsletterInner}`}>
          <div>
            <p className={styles.newsletterTitle}>Fique por dentro das novidades</p>
            <p className={styles.newsletterSub}>Promoções exclusivas e lançamentos direto no seu e-mail.</p>
          </div>
          <div className={styles.newsletterForm}>
            <input
              type="email"
              placeholder="seu@email.com"
              className={styles.emailInput}
            />
            <button className={styles.submitBtn}>Inscrever</button>
          </div>
        </div>
      </div>

      <div className={`container ${styles.main}`}>
        {/* Brand */}
        <div className={styles.brand}>
          <div className={styles.logoRow}>
            <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
              <polygon points="14,2 26,8 26,20 14,26 2,20 2,8" stroke="#00e5ff" strokeWidth="1.5" fill="rgba(0,229,255,0.08)" />
              <circle cx="14" cy="14" r="3" fill="#00e5ff" />
            </svg>
            <span className={styles.logoName}>NEXUS<span>HARDWARE</span></span>
          </div>
          <p className={styles.tagline}>
            Performance sem limites. Tecnologia de ponta para quem não aceita menos que o melhor.
          </p>
          {/* Socials */}
          <div className={styles.socials}>
            {[
              { name: 'GitHub', path: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22' },
              { name: 'Twitter/X', path: 'M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z' },
              { name: 'Instagram', path: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z M17.5 6.5h.01 M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z' },
              { name: 'YouTube', path: 'M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z M9.75 15.02l5.75-3.02-5.75-3.02v6.04z' },
            ].map((s) => (
              <a key={s.name} href="#" className={styles.social} aria-label={s.name}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d={s.path} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        {Object.entries(LINKS).map(([section, links]) => (
          <div key={section} className={styles.linkCol}>
            <h4 className={styles.colTitle}>{section}</h4>
            <ul className={styles.linkList}>
              {links.map((l) => (
                <li key={l}><a href="#" className={styles.link}>{l}</a></li>
              ))}
            </ul>
          </div>
        ))}

        {/* Contact */}
        <div className={styles.contact}>
          <h4 className={styles.colTitle}>Contato</h4>
          <div className={styles.contactItems}>
            {[
              { icon: '', label: 'contato@nexushardware.com.br' },
              { icon: '', label: '(75) 99188-0622' },
              { icon: '', label: 'Av. Cangula, 1000\nAlagoinhas, BA' },
              { icon: '', label: 'Seg–Sex: 9h–18h\nSáb: 9h–13h' },
            ].map((c, i) => (
              <div key={i} className={styles.contactItem}>
                <span className={styles.contactIcon}>{c.icon}</span>
                <span className={styles.contactText}>{c.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <p className={styles.copyright}>
            © 2025 NEXUS Hardware. Todos os direitos reservados.
          </p>
          <div className={styles.payIcons}>
            {['Visa', 'Master', 'Pix', 'Boleto'].map(p => (
              <span key={p} className={styles.payIcon}>{p}</span>
            ))}
          </div>
          <div className={styles.legalLinks}>
            <a href="#">Privacidade</a>
            <a href="#">Termos</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
