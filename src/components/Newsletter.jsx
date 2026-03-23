import { useState } from 'react'
import useInView from '../hooks/useInView'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [ref, inView] = useInView()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <section className="bg-linen py-28 px-6 text-center">
      <div
        ref={ref}
        className={`max-w-xl mx-auto fade-up ${inView ? 'in-view' : ''}`}
      >
        <p className="font-body text-[0.65rem] tracking-[0.45em] uppercase text-rose/70 mb-5">
          Stay in Season
        </p>
        <h2
          className="font-display italic text-bark mb-3"
          style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
        >
          The Season's Edit
        </h2>
        <p className="font-serif italic text-fog text-xl leading-relaxed mb-10">
          New arrivals, slow stories, and care notes — once a month.
        </p>

        {submitted ? (
          <div className="border border-petal/40 p-6">
            <p className="font-display italic text-bark text-xl mb-1">Thank you.</p>
            <p className="font-body text-fog text-sm">You'll hear from us with the next season's edit.</p>
          </div>
        ) : (
          <>
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flora-input flex-1"
                required
              />
              <button
                type="submit"
                className="bg-rose text-cream font-body text-[0.65rem] tracking-[0.3em] uppercase px-8 py-4 hover:bg-bark transition-colors duration-300 whitespace-nowrap flex-shrink-0"
              >
                Subscribe
              </button>
            </form>
            <p className="font-body text-fog text-[0.6rem] mt-4 tracking-wide">
              No spam. Unsubscribe anytime. We hate clutter too.
            </p>
          </>
        )}
      </div>
    </section>
  )
}
