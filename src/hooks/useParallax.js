import { useEffect, useRef } from 'react'

export default function useParallax(speed = 0.4) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const handleScroll = () => {
      el.style.setProperty('--parallax-y', `${window.scrollY * speed}px`)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [speed])

  return ref
}
