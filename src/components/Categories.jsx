import useInView from '../hooks/useInView'

const BASE = 'https://images.unsplash.com/photo-'
const Q = '?w=800&q=80&fit=crop&crop=top'

const CATS = [
  {
    name: 'Dresses',
    count: '24 pieces',
    image: `${BASE}1521577352947-9bb58764b69a${Q}`,
  },
  {
    name: 'Tops',
    count: '18 pieces',
    image: `${BASE}1551488831-00ddcb6c6bd3${Q}`,
  },
  {
    name: 'Outerwear',
    count: '12 pieces',
    image: `${BASE}1516762689617-e1cffcef479d${Q}`,
  },
]

export default function Categories() {
  const [ref, inView] = useInView({ threshold: 0.1 })

  return (
    <section id="collection" className="bg-cream">
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-4">
        <p className="font-body text-[0.65rem] tracking-[0.45em] uppercase text-rose/70 mb-3">
          Browse
        </p>
        <h2
          className="font-display text-bark leading-tight"
          style={{ fontSize: 'clamp(1.8rem, 3vw, 3rem)' }}
        >
          Shop by Category
        </h2>
      </div>

      <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-0">
        {CATS.map((cat, i) => (
          <div
            key={cat.name}
            className="category-tile relative overflow-hidden cursor-pointer"
            style={{ height: '500px' }}
          >
            {/* Image — clip-path reveal with stagger */}
            <div
              className={`absolute inset-0 reveal-clip-left ${inView ? 'in-view' : ''}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover object-top"
              />
              {/* Dark gradient overlay for text legibility */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(107,74,58,0.65) 0%, rgba(107,74,58,0.1) 60%, transparent 100%)',
                }}
              />
            </div>

            {/* Content */}
            <div className="absolute bottom-8 left-8 z-10">
              <p className="font-body text-[0.6rem] tracking-[0.3em] uppercase text-cream/60 mb-1">
                {cat.count}
              </p>
              <p
                className="font-display text-cream"
                style={{ fontSize: 'clamp(2rem, 3vw, 2.8rem)' }}
              >
                {cat.name}
              </p>
            </div>

            {/* Hover overlay */}
            <div className="category-overlay absolute inset-0 bg-rose/80 flex items-center justify-center z-20">
              <span className="font-display italic text-cream text-2xl">
                Shop Now →
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
