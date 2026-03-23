import useInView from '../hooks/useInView'

const PILLARS = [
  {
    title: 'Slow Made',
    text: 'Every piece is constructed over weeks, not hours. We refuse the speed of fast fashion and the waste it brings.',
  },
  {
    title: 'Natural Fabrics',
    text: 'Linen, organic cotton, Tencel, and heritage wool. Nothing synthetic, nothing extracted at hidden cost.',
  },
  {
    title: 'Carbon Neutral',
    text: 'Certified B Corp. All shipping offsets included. Our studio runs entirely on renewable energy.',
  },
]

function PillarIcon({ index }) {
  if (index === 0) return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-rose flex-shrink-0">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.2"/>
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.2"/>
    </svg>
  )
  if (index === 1) return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-rose flex-shrink-0">
      <path d="M12 2L22 20H2L12 2Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
    </svg>
  )
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-moss flex-shrink-0">
      <path d="M12 3C6 3 3 8 3 12c0 6 9 10 9 10s9-4 9-10c0-4-3-9-9-9z" stroke="currentColor" strokeWidth="1.2"/>
    </svg>
  )
}

export default function Philosophy() {
  const [leftRef, leftInView] = useInView()
  const [rightRef, rightInView] = useInView()

  return (
    <section id="about" className="bg-linen py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          {/* Left — manifesto */}
          <div ref={leftRef} className={`fade-up ${leftInView ? 'in-view' : ''}`}>
            <p className="font-body text-[0.65rem] tracking-[0.45em] uppercase text-rose/70 mb-6">
              Our Philosophy
            </p>
            <h2
              className="font-display italic text-bark leading-[1.15] mb-6"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3.2rem)' }}
            >
              We believe in clothes that last.
            </h2>
            <hr className="rose-rule w-16 mb-6" />
            <p className="font-body text-fog leading-loose text-base mb-6">
              FLORA was founded on a simple conviction: that the fashion industry's relationship with speed is broken. We make pieces slowly, from natural materials, in small batches — so nothing is wasted and everything is intentional.
            </p>
            <p className="font-body text-fog leading-loose text-base mb-8">
              Our clothes are designed to be worn for years, not seasons. To soften with wear. To carry the memory of every moment you've dressed in them.
            </p>
            <a
              href="#"
              className="font-body text-[0.65rem] tracking-[0.3em] uppercase text-rose border-b border-rose/50 pb-0.5 hover:text-bark hover:border-bark transition-all duration-300"
            >
              Read our manifesto →
            </a>
          </div>

          {/* Right — pillars */}
          <div ref={rightRef} className="flex flex-col gap-8">
            {PILLARS.map((pillar, i) => (
              <div
                key={pillar.title}
                className={`flex gap-5 items-start fade-up ${rightInView ? 'in-view' : ''}`}
                style={{ '--delay': `${i * 120}ms` }}
              >
                <PillarIcon index={i} />
                <div>
                  <h3 className="font-display text-bark text-xl mb-2">{pillar.title}</h3>
                  <p className="font-body text-fog text-sm leading-loose">{pillar.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
