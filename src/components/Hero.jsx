import useParallax from '../hooks/useParallax'

const HERO_IMG = 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&q=80&fit=crop'

export default function Hero() {
  const bgRef = useParallax(0.25)

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-linen">
      {/* Parallax background image */}
      <div
        ref={bgRef}
        className="parallax-bg absolute inset-0 pointer-events-none"
        style={{ top: '-15%', bottom: '-15%' }}
      >
        <img
          src={HERO_IMG}
          alt="Hero"
          className="w-full h-full object-cover object-top"
        />
        {/* Soft overlay — keeps image visible, text readable */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(240,234,224,0.55) 0%, rgba(240,234,224,0.72) 60%, rgba(240,234,224,0.85) 100%)',
          }}
        />
      </div>


      {/* Hero content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center pt-24 pb-16">
        {/* Eyebrow */}
        <p className="font-body text-[0.65rem] tracking-[0.45em] uppercase text-rose mb-8">
          Spring Collection 2026
        </p>

        {/* Headline */}
        <h1
          className="font-display italic text-bark leading-[1.1] mb-6"
          style={{ fontSize: 'clamp(3.2rem, 6vw, 7rem)' }}
        >
          Dressed in
          <br />
          the{' '}
          <span className="text-rose">language</span>
          <br />
          of{' '}
          <span className="text-rose">flowers.</span>
        </h1>

        {/* Rule */}
        <hr className="rose-rule w-24 mx-auto mb-6" />

        {/* Subtitle */}
        <p className="font-serif italic text-fog text-xl md:text-2xl leading-relaxed mb-12 max-w-sm mx-auto">
          Pieces made slowly, worn forever.
        </p>

        {/* CTAs */}
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="#collection"
            className="font-body text-[0.7rem] tracking-[0.3em] uppercase px-10 py-4 bg-rose text-cream hover:bg-petal hover:text-bark transition-colors duration-300"
          >
            Shop New Arrivals
          </a>
          <a
            href="#lookbook"
            className="font-body text-[0.7rem] tracking-[0.3em] uppercase px-10 py-4 border border-petal text-bark hover:border-rose hover:text-rose transition-all duration-300"
          >
            View Lookbook
          </a>
        </div>
      </div>

      {/* Scroll arrow */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-40 animate-bounce">
        <svg width="20" height="30" viewBox="0 0 20 30" fill="none">
          <line x1="10" y1="0" x2="10" y2="24" stroke="#6B4A3A" strokeWidth="1.2"/>
          <polyline points="4,18 10,26 16,18" stroke="#6B4A3A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        </svg>
      </div>
    </section>
  )
}
