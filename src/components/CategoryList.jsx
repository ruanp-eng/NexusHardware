import { categories } from '../data/products'
import styles from './CategoryList.module.css'

export default function CategoryList({ activeCategory, onSelect }) {
  return (
    <section className={styles.wrapper} id="categories">
      <div className="container">
        <h2 className={`section-title ${styles.title}`}>Categorias</h2>

        <div className={styles.grid}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`${styles.card} ${activeCategory === cat.id ? styles.active : ''}`}
              onClick={() => onSelect(cat.id)}
              aria-pressed={activeCategory === cat.id}
            >
              <span className={styles.icon}>{cat.icon}</span>
              <span className={styles.label}>{cat.label}</span>
              {activeCategory === cat.id && <span className={styles.activeDot} />}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
