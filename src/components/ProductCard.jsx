import styles from './ProductCard.module.css'

export default function ProductCard({ product }) {
  const { name, image, description, price, oldPrice, promo, badge, category, rating, reviews, specs } = product

  const formatPrice = (p) =>
    p.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

  const discount = oldPrice ? Math.round((1 - price / oldPrice) * 100) : null

  const stars = Array.from({ length: 5 }, (_, i) => i < Math.round(rating) ? '★' : '☆')

  return (
    <article className={`${styles.card} ${promo ? styles.cardPromo : ''}`}>
      {/* Image */}
      <div className={styles.imageWrap}>
        <img src={image} alt={name} className={styles.image} loading="lazy" />
        <div className={styles.imageOverlay} />

        {/* Badges */}
        <div className={styles.badges}>
          {badge && <span className={styles.badge}>{badge}</span>}
          {promo && !badge && <span className={`${styles.badge} ${styles.badgePromo}`}>PROMO</span>}
        </div>

        {/* Category chip */}
        <span className={styles.catChip}>{category.toUpperCase()}</span>

        {/* Quick action overlay */}
        <div className={styles.quickActions}>
          <button className={styles.quickBtn} aria-label="Adicionar ao carrinho">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            Carrinho
          </button>
          <button className={styles.quickBtnWish} aria-label="Lista de desejos">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Body */}
      <div className={styles.body}>
        <h3 className={styles.name}>{name}</h3>

        {/* Rating */}
        <div className={styles.ratingRow}>
          <span className={styles.stars}>{stars.join('')}</span>
          <span className={styles.ratingNum}>{rating}</span>
          <span className={styles.reviews}>({reviews})</span>
        </div>

        <p className={styles.desc}>{description}</p>

        {/* Specs */}
        <div className={styles.specs}>
          {specs.slice(0, 3).map((s, i) => (
            <span key={i} className={styles.spec}>{s}</span>
          ))}
        </div>

        {/* Price */}
        <div className={styles.footer}>
          <div className={styles.priceBlock}>
            {oldPrice && (
              <div className={styles.oldPriceRow}>
                <span className={styles.oldPrice}>{formatPrice(oldPrice)}</span>
                {discount && <span className={styles.discount}>-{discount}%</span>}
              </div>
            )}
            <span className={styles.price}>{formatPrice(price)}</span>
          </div>

          <button className={styles.addBtn} aria-label="Comprar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </button>
        </div>
      </div>
    </article>
  )
}
