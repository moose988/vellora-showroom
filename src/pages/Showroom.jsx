import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import PageWrapper from '../components/layout/PageWrapper'
import SectionHeading from '../components/ui/SectionHeading'
import ProductCard from '../components/ui/ProductCard'
import RevealOnScroll from '../components/animations/RevealOnScroll'
import { products } from '../data/products'
import { categories } from '../data/collections'
import './Showroom.css'

export default function Showroom() {
  const [searchParams] = useSearchParams()
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const cat = searchParams.get('category')
    if (cat && categories.some((c) => c.id === cat)) {
      setActiveCategory(cat)
    }
  }, [searchParams])

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCategory = activeCategory === 'all' || p.category === activeCategory
      const query = searchQuery.toLowerCase()
      const matchSearch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.shortDescription.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      return matchCategory && matchSearch
    })
  }, [activeCategory, searchQuery])

  return (
    <PageWrapper className="showroom-page">
      <section className="page-hero showroom-hero">
        <div className="container">
          <RevealOnScroll>
            <span className="page-hero__label">Showroom</span>
            <h1 className="page-hero__title">Our Collections</h1>
            <p className="page-hero__desc">
              Explore selected pieces, premium finishes, and tailored solutions for every space.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="showroom-filters">
            <div className="showroom-filters__categories">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={`showroom-filters__btn ${activeCategory === cat.id ? 'showroom-filters__btn--active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <div className="showroom-filters__search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              <input
                type="search"
                placeholder="Search collections..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search products"
              />
            </div>
          </div>

          <p className="showroom-count">
            {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'} found
          </p>

          <AnimatePresence mode="popLayout">
            <div className="showroom-grid">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="showroom-empty">
              <p>No pieces match your search. Try a different category or term.</p>
            </div>
          )}
        </div>
      </section>
    </PageWrapper>
  )
}
