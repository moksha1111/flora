import { useState } from 'react'
import useInView from '../hooks/useInView'
import { products } from '../data/products'

function ProductCard({ product, delay }) {
  const [activeColor, setActiveColor] = useState(0)
  const current = product.colors[activeColor]

  return (
    <div
      className="stagger-item product-card"
      style={{ '--delay': `${delay}ms` }}
    >
      {/* Image area */}
      <div className="relative overflow-hidden" style={{ height: '340px' }}>
        <img
          src={product.image}
          alt={product.name}
          className="card-img absolute inset-0 w-full h-full object-cover object-top"
        />
        {/* Soft warm overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'rgba(107,74,58,0.08)' }}
        />
        {/* Tag */}
        {product.tag && (
          <span className="absolute top-3 left-3 font-body text-[0.55rem] tracking-[0.2em] uppercase bg-cream/90 text-bark px-2.5 py-1 z-10">
            {product.tag}
          </span>
        )}
        {/* Quick Add */}
        <div className="quick-add absolute bottom-0 left-0 right-0 bg-bark/90 text-cream text-center font-body text-[0.65rem] tracking-[0.3em] uppercase py-3.5 cursor-pointer hover:bg-bark transition-colors z-10">
          + Quick Add
        </div>
      </div>

      {/* Card body */}
      <div className="bg-blush/40 p-4 border-t border-petal/30">
        <div className="flex justify-between items-start mb-1.5">
          <h3 className="font-display text-bark text-base leading-tight">{product.name}</h3>
          <span className="font-serif italic text-rose text-lg ml-2 flex-shrink-0">{product.price}</span>
        </div>
        <p className="font-body text-fog text-[0.65rem] tracking-widest uppercase mb-3">{product.category}</p>

        {/* Color swatches */}
        <div className="flex items-center gap-2 flex-wrap">
          {product.colors.map((color, i) => (
            <button
              key={i}
              onClick={() => setActiveColor(i)}
              title={color.name}
              className={`w-4 h-4 rounded-full border-2 transition-all duration-200 flex-shrink-0 ${
                i === activeColor
                  ? 'border-bark scale-110'
                  : 'border-petal/40 hover:border-petal'
              }`}
              style={{ background: color.dot }}
              aria-label={color.name}
            />
          ))}
          <span className="font-body text-fog text-[0.6rem] tracking-wide ml-1">
            {current.name}
          </span>
        </div>
      </div>
    </div>
  )
}

export default function Products() {
  const [headRef, headInView] = useInView()
  const [gridRef, gridInView] = useInView({ threshold: 0.05 })

  return (
    <section id="products" className="bg-cream py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="font-body text-[0.65rem] tracking-[0.45em] uppercase text-rose/70 mb-4">
            New Season
          </p>
          <div
            ref={headRef}
            className={`reveal-clip inline-block ${headInView ? 'in-view' : ''}`}
          >
            <h2
              className="font-display text-bark"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
            >
              Featured Pieces
            </h2>
          </div>
          <hr className="rose-rule w-20 mx-auto mt-6" />
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className={`stagger-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ${gridInView ? 'in-view' : ''}`}
        >
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} delay={i * 80} />
          ))}
        </div>

        {/* View all CTA */}
        <div className="text-center mt-14">
          <a
            href="#collection"
            className="font-body text-[0.65rem] tracking-[0.3em] uppercase px-10 py-4 border border-petal text-bark hover:border-rose hover:text-rose transition-all duration-300 inline-block"
          >
            View All Pieces
          </a>
        </div>
      </div>
    </section>
  )
}
