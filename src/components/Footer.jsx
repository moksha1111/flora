const LINKS = {
  Collection: ['Dresses', 'Tops', 'Outerwear', 'New Arrivals'],
  'The House': ['About FLORA', 'Our Philosophy', 'Sustainability', 'Press'],
  Help: ['Sizing Guide', 'Care Instructions', 'Returns', 'Contact'],
}

const SOCIAL = ['Instagram', 'Pinterest', 'TikTok']

export default function Footer() {
  return (
    <footer>
      {/* Top band */}
      <div className="bg-bark text-cream py-14 text-center">
        <p className="font-display tracking-[0.4em] uppercase text-2xl md:text-3xl mb-2">
          FLORA
        </p>
        <p className="font-serif italic text-cream/50 text-base">
          Dressed slowly. Worn forever.
        </p>
      </div>

      {/* Main footer */}
      <div className="bg-cream border-t border-petal/30 py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <p className="font-body text-[0.6rem] tracking-[0.3em] uppercase text-fog mb-3">
              Based in
            </p>
            <p className="font-body text-bark text-sm mb-4">
              London, UK · Available Worldwide
            </p>
            <p className="font-body text-fog text-sm leading-relaxed mb-5">
              Small-batch slow fashion for the thoughtfully dressed.
            </p>
            {/* Sustainability badge */}
            <span className="inline-block border border-moss/40 text-moss font-body text-[0.55rem] tracking-[0.2em] uppercase px-3 py-1.5">
              Certified B Corp · Carbon Neutral
            </span>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([heading, items]) => (
            <div key={heading}>
              <p className="font-body text-[0.6rem] tracking-[0.3em] uppercase text-rose mb-4">
                {heading}
              </p>
              <ul className="flex flex-col gap-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="font-body text-fog text-sm hover:text-bark transition-colors duration-200"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Social */}
          <div>
            <p className="font-body text-[0.6rem] tracking-[0.3em] uppercase text-rose mb-4">
              Follow
            </p>
            <ul className="flex flex-col gap-2.5">
              {SOCIAL.map((s) => (
                <li key={s}>
                  <a
                    href="#"
                    className="font-body text-fog text-sm hover:text-bark transition-colors duration-200"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="max-w-7xl mx-auto border-t border-petal/30 mt-12 pt-6 flex flex-col md:flex-row md:justify-between gap-2">
          <p className="font-body text-fog text-[0.65rem] tracking-wide">
            © 2026 FLORA. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Use', 'Cookie Settings'].map((l) => (
              <a
                key={l}
                href="#"
                className="font-body text-fog text-[0.65rem] tracking-wide hover:text-bark transition-colors"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
