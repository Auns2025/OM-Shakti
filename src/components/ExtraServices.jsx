import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { EXTRA_SERVICES } from '../config.js'

const ICON_PATHS = [
  ['M3 10h18v10H3z', 'M7 10V6h10v4', 'M7 14h.01M11 14h.01M15 14h.01M7 17h.01M11 17h.01M15 17h.01'],
  ['M3 11 12 4l9 7', 'M5 10v10h14V10', 'M9 20v-6h6v6', 'M19 4v4'],
  ['M7 3v4M17 3v4M4 9h16', 'M5 5h14a1 1 0 0 1 1 1v14H4V6a1 1 0 0 1 1-1Z', 'm9 15 2 2 4-4'],
  ['M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0', 'M12 3v3M12 18v3M3 12h3M18 12h3M5.64 5.64l2.12 2.12M16.24 16.24l2.12 2.12M18.36 5.64l-2.12 2.12M7.76 16.24l-2.12 2.12'],
  ['M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9', 'm8 3 4 4 4-4M8 21l4-4 4 4M3 12l5-2v4l-5-2ZM21 12l-5-2v4l5-2Z'],
  ['M5 3h14v18H5z', 'M12 6v8M9 8l3 3 3-3M9 16h.01M15 16h.01'],
  ['M14 4 4 14l6 6L20 10l-6-6Z', 'm12 6 6 6', 'M3 21h18'],
]

function ServiceIcon({ paths }) {
  return (
    <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths.map((d) => <path key={d} d={d} />)}
    </svg>
  )
}

export default function ExtraServices() {
  const root = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia(root)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const cards = root.current.querySelectorAll('.extra-service-card')
      gsap.fromTo(cards, { y: 42, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.75, stagger: 0.1, ease: 'power3.out', clearProps: 'transform',
        scrollTrigger: { trigger: root.current, start: 'top 82%', once: true },
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="maintenance" ref={root} className="bg-sand px-5 py-20 sm:px-10 lg:py-28">
      <div className="mx-auto max-w-3xl text-center" data-reveal>
        <p className="font-script text-6xl leading-[0.6]">Beyond the Build</p>
        <h2 className="mt-2 font-serif text-4xl leading-tight text-gold-grad sm:text-5xl lg:text-6xl">Maintenance, Cooling &amp; Fabrication</h2>
        <p className="mt-4 text-lg text-ink/70">Specialist support to keep your building, equipment and cooling systems performing at their best.</p>
      </div>
      <div className="mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
        {EXTRA_SERVICES.map(([title, description], index) => (
          <article key={title} className="extra-service-card rounded-3xl border border-ink/10 bg-cream p-6 shadow-lg sm:p-7">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gold-grad text-white">
              <ServiceIcon paths={ICON_PATHS[index]} />
            </div>
            <h3 className="mt-5 text-xl font-semibold leading-snug text-teal">{title}</h3>
            <p className="mt-2 leading-relaxed text-ink/65">{description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
