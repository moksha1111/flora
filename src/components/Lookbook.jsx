import useInView from '../hooks/useInView'

const BASE = 'https://images.unsplash.com/photo-'
const Q = '?w=700&q=80&fit=crop&crop=top'

const PANELS = [
  {
    image: `${BASE}1467043237213-65f2da53396f${Q}`,
    caption: '"The morning light on linen"',
    collection: 'Spring / Summer 2026',
  },
  {
    image: `${BASE}1506629082955-511b1aa562c8${Q}`,
    caption: '"Wild garden, barefoot hour"',
    collection: 'The Meadow Edit',
  },
  {
    image: `${BASE}1459156212016-c812468e2115${Q}`,
    caption: '"Moss and damp stone"',
    collection: 'Earth Tones',
  },
  {
    image: `${BASE}1524275539700-cf51138f679b${Q}`,
    caption: '"A dress for standing still"',
    collection: 'Slow Afternoon',
  },
]

export default function Lookbook() {
  const [headRef, headInView] = useInView()

  return (
    <section id="lookbook" className="bg-linen py-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <p className="font-body text-[0.65rem] tracking-[0.45em] uppercase text-rose/70 mb-4">
          Editorial
        </p>
        <div className="flex items-end justify-between">
          <div
            ref={headRef}
            className={`reveal-clip ${headInView ? 'in-view' : ''}`}
          >
            <h2
              className="font-display italic text-bark"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
            >
              The Lookbook
            </h2>
          </div>
          <p className="hidden md:block font-body text-[0.65rem] tracking-widest uppercase text-fog">
            Scroll to explore →
          </p>
        </div>
      </div>

      {/* Horizontal scroll strip */}
      <div className="overflow-x-auto no-scrollbar">
        <div className="flex gap-0.5 px-6" style={{ width: 'max-content' }}>
          {PANELS.map((panel, i) => (
            <div
              key={i}
              className="lookbook-panel relative flex-shrink-0 overflow-hidden"
              style={{ width: '340px', height: '520px' }}
            >
              <img
                src={panel.image}
                alt={panel.caption}
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
              {/* Gradient overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(60,30,20,0.75) 0%, rgba(60,30,20,0.1) 50%, transparent 100%)',
                }}
              />
              {/* Caption — always show */}
              <div className="absolute bottom-0 left-0 right-0 z-10 p-8">
                <p className="lookbook-caption font-display italic text-cream/90 text-xl leading-snug mb-2">
                  {panel.caption}
                </p>
                <div className="flex items-center justify-between">
                  <p className="font-body text-[0.6rem] tracking-[0.3em] uppercase text-cream/55">
                    {panel.collection}
                  </p>
                  <p className="font-body text-[0.55rem] tracking-[0.3em] uppercase text-cream/35">
                    {String(i + 1).padStart(2, '0')} / {String(PANELS.length).padStart(2, '0')}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
