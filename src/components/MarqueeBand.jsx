const TEXT = 'NEW ARRIVALS · SLOW FASHION · MADE TO LAST · SPRING COLLECTION · FREE RETURNS · NATURAL FABRICS · '

export default function MarqueeBand() {
  // Duplicate the text string so the -50% translateX loop is seamless
  const repeated = TEXT.repeat(5)

  return (
    <div className="bg-rose overflow-hidden py-3 border-y border-rose/20">
      <div className="marquee-track">
        <span className="font-body text-cream text-[0.6rem] tracking-[0.3em] uppercase whitespace-nowrap">
          {repeated}
        </span>
        <span className="font-body text-cream text-[0.6rem] tracking-[0.3em] uppercase whitespace-nowrap">
          {repeated}
        </span>
      </div>
    </div>
  )
}
