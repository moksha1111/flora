import { useState } from 'react'
import useInView from '../hooks/useInView'
import { bestsellers } from '../data/products'

function StarRating({ rating, reviews }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <svg
            key={n}
            width="10"
            height="10"
            viewBox="0 0 10 10"
            className={n <= Math.round(rating) ? 'text-rose' : 'text-petal/40'}
            fill="currentColor"
          >
            <polygon points="5,1 6.2,3.8 9.5,4.1 7.1,6.2 7.9,9.4 5,7.8 2.1,9.4 2.9,6.2 0.5,4.1 3.8,3.8" />
          </svg>
        ))}
      </div>
      <span className="font-body text-fog text-[0.6rem]">
        {rating} ({reviews} reviews)
      </span>
    </div>
  )
}

function BestsellerCard({ product, delay }) {
  const [activeColor, setActiveColor] = useState(0)
  const current = product.colors[activeColor]

  return (
    <div
      className="stagger-item product-card group"
      style={{ '--delay': `${delay}ms` }}
    >
      {/* Image area */}
      <div className="relative overflow-hidden" style={{ height: '360px' }}>
        <img
          src={product.image}
          alt={product.name}
          className="card-img absolute inset-0 w-full h-full object-cover object-top"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'rgba(107,74,58,0.06)' }}
        />
        {product.tag && (
          <span className="absolute top-3 left-3 font-body text-[0.55rem] tracking-[0.2em] uppercase bg-cream/90 text-bark px-2.5 py-1 z-10">
            {product.tag}
          </span>
        )}
        <div className="quick-add absolute bottom-0 left-0 right-0 bg-bark/90 text-cream text-center font-body text-[0.65rem] tracking-[0.3em] uppercase py-3.5 cursor-pointer z-10">
          + Quick Add
        </div>
      </div>

      {/* Card body */}
      <div className="bg-cream p-4 border-t-2 border-petal/40">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-display text-bark text-base leading-tight">{product.name}</h3>
          <span className="font-serif italic text-rose text-xl ml-2 flex-shrink-0">{product.price}</span>
        </div>
        <p className="font-body text-fog text-[0.65rem] tracking-widest uppercase mb-2">{product.category}</p>
        <StarRating rating={product.rating} reviews={product.reviews} />

        {/* Color swatches */}
        <div className="flex items-center gap-2 mt-3 flex-wrap">
          {product.colors.map((color, i) => (
            <button
              key={i}
              onClick={() => setActiveColor(i)}
              title={color.name}
              className={`w-4 h-4 rounded-full border-2 transition-all duration-200 ${
                i === activeColor ? 'border-bark scale-110' : 'border-petal/40 hover:border-petal'
              }`}
              style={{ background: color.dot }}
              aria-label={color.name}
            />
          ))}
          <span className="font-body text-fog text-[0.6rem] ml-1">{current.name}</span>
        </div>

        <a
          href="#"
          className="block mt-4 font-body text-[0.6rem] tracking-[0.25em] uppercase text-rose border-b border-rose/40 pb-0.5 w-fit hover:text-bark hover:border-bark transition-all duration-300"
        >
          View Details →
        </a>
      </div>
    </div>
  )
}

export default function Bestsellers() {
  const [headRef, headInView] = useInView()
  const [gridRef, gridInView] = useInView({ threshold: 0.05 })

  return (
    <section className="bg-cream py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="font-body text-[0.65rem] tracking-[0.45em] uppercase text-rose/70 mb-4">
            Most Loved
          </p>
          <div
            ref={headRef}
            className={`reveal-clip inline-block ${headInView ? 'in-view' : ''}`}
          >
            <h2
              className="font-display text-bark"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
            >
              Bestsellers
            </h2>
          </div>
          <hr className="rose-rule w-20 mx-auto mt-6" />
        </div>

        <div
          ref={gridRef}
          className={`stagger-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 ${gridInView ? 'in-view' : ''}`}
        >
          {bestsellers.map((p, i) => (
            <BestsellerCard key={p.id} product={p} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}
