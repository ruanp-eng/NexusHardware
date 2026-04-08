import { useState, useEffect, useCallback } from 'react'
import { featuredSlides } from '../data/products'
import styles from './Slideshow.module.css'

export default function Slideshow() {
  const [current, setCurrent] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const goTo = useCallback((idx) => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrent(idx)
    setTimeout(() => setIsAnimating(false), 500)
  }, [isAnimating])

  const next = useCallback(() => {
    goTo((current + 1) % featuredSlides.length)
  }, [current, goTo])

  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next])

  const slide = featuredSlides[current]

  const formatPrice = (p) =>
    p.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

  const discount = slide.oldPrice
    ? Math.round((1 - slide.price / slide.oldPrice) * 100)
    : null

  return (
    <section className={styles.slideshow} id="hero">
      {/* Background image */}
      <div
        className={`${styles.bg} ${isAnimating ? styles.bgTransition : ''}`}
        style={{ backgroundImage: `url(${slide.image})` }}
      />
      <div className={styles.overlay} />

      {/* Grid lines effect */}
      <div className={styles.gridLines} />

      <div className={`container ${styles.content}`}>
        <div className={styles.info}>
          {/* Category tag */}
          <span className={styles.categoryTag}>
            {slide.category.toUpperCase()} · FEATURED
          </span>

          {/* Badge */}
          {slide.badge && (
            <span className={styles.badge}>{slide.badge}</span>
          )}

          {/* Title */}
          <h1 className={styles.title}>{slide.name}</h1>

          {/* Specs chips */}
          <div className={styles.specs}>
            {slide.specs.map((s, i) => (
              <span key={i} className={styles.spec}>{s}</span>
            ))}
          </div>

          {/* Description */}
          <p className={styles.desc}>{slide.description}</p>

          {/* Price */}
          <div className={styles.priceRow}>
            {slide.oldPrice && (
              <span className={styles.oldPrice}>{formatPrice(slide.oldPrice)}</span>
            )}
            {discount && (
              <span className={styles.discountBadge}>-{discount}%</span>
            )}
            <span className={styles.price}>{formatPrice(slide.price)}</span>
          </div>

          {/* CTA */}
          <div className={styles.ctas}>
            <button className={styles.btnPrimary}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
              Adicionar ao Carrinho
            </button>
            <button className={styles.btnSecondary}>Ver Detalhes</button>
          </div>
        </div>

        {/* Product image */}
        <div className={styles.imageWrap}>
          <div className={styles.imageBg} />
          <img
            key={current}
            src={slide.image}
            alt={slide.name}
            className={`${styles.productImg} ${isAnimating ? styles.imgIn : ''}`}
          />
        </div>
      </div>

      {/* Dots + arrows */}
      <div className={`container ${styles.controls}`}>
        <div className={styles.dots}>
          {featuredSlides.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        <div className={styles.arrows}>
          <button
            className={styles.arrow}
            onClick={() => goTo((current - 1 + featuredSlides.length) % featuredSlides.length)}
            aria-label="Anterior"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
          <button className={styles.arrow} onClick={next} aria-label="Próximo">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
