import { useState, useMemo } from 'react'
import Slideshow from '../components/Slideshow'
import CategoryList from '../components/CategoryList'
import ProductCard from '../components/ProductCard'
import { products, promoProducts } from '../data/products'
import styles from './HomePage.module.css'

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [sortBy, setSortBy] = useState('default')

  const filteredProducts = useMemo(() => {
    let list = activeCategory === 'all'
      ? products
      : products.filter(p => p.category === activeCategory)

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
    else if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
    else if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)

    return list
  }, [activeCategory, sortBy])

  return (
    <main>
      {/* Hero slideshow */}
      <Slideshow />

      {/* Stats banner */}
      <div className={`${styles.statsBanner} grid-bg`}>
        <div className={`container ${styles.statsInner}`}>
          {[
            { value: '10.000+', label: 'Produtos em Estoque' },
            { value: '50.000+', label: 'Clientes Satisfeitos' },
            { value: '99.8%', label: 'Avaliações Positivas' },
            { value: '24h', label: 'Suporte Técnico' },
          ].map((s) => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Promoções destaque */}
      <section className={styles.promoSection} id="promos">
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className="section-title">Promoções em Destaque</h2>
            <span className={styles.sectionCount}>{promoProducts.length} ofertas</span>
          </div>
          <div className={styles.promoGrid}>
            {promoProducts.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className={styles.divider} />

      {/* Categories */}
      <CategoryList activeCategory={activeCategory} onSelect={setActiveCategory} />

      {/* Products */}
      <section className={styles.productsSection} id="products">
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className="section-title">
              {activeCategory === 'all' ? 'Todos os Produtos' : 'Produtos Filtrados'}
            </h2>
            <div className={styles.sortRow}>
              <span className={styles.productCount}>{filteredProducts.length} produto{filteredProducts.length !== 1 ? 's' : ''}</span>
              <select
                className={styles.sortSelect}
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
              >
                <option value="default">Relevância</option>
                <option value="price-asc">Menor Preço</option>
                <option value="price-desc">Maior Preço</option>
                <option value="rating">Melhor Avaliado</option>
              </select>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className={styles.productsGrid}>
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <span className={styles.emptyIcon}>◈</span>
              <p>Nenhum produto encontrado nesta categoria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Banner CTA */}
      <section className={styles.ctaBanner}>
        <div className={`container ${styles.ctaInner}`}>
          <div className={styles.ctaContent}>
            <p className={styles.ctaTag}>MONTAGEM PERSONALIZADA</p>
            <h2 className={styles.ctaTitle}>Monte o PC dos seus sonhos</h2>
            <p className={styles.ctaSub}>
              Nossa equipe de especialistas te ajuda a escolher cada componente. Compatibilidade garantida.
            </p>
            <button className={styles.ctaBtn}>Falar com Especialista →</button>
          </div>
          <div className={styles.ctaDecor}>
            {[...Array(6)].map((_, i) => (
              <div key={i} className={styles.ctaDecorItem} style={{ '--i': i }} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
