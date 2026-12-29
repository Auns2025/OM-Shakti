import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ABOUT_IMAGES } from '../assets/images.js'

const PILLARS = [
  ['Multi-Disciplinary Expertise', 'Fit-out, MEP and maintenance works under one team.'],
  ['Project-Focused Execution', 'Practical, timely and quality-driven delivery.'],
  ['Reliable Technical Support', 'Long-term maintenance for optimal performance.'],
]

function PhotoTile({ src, alt, label, className = '' }) {
  return (
    <article className={`about-tile group relative overflow-hidden rounded-3xl bg-cocoa shadow-xl ${className}`}>
      <img src={src} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
      <p className="absolute bottom-4 left-5 text-sm font-medium tracking-wide text-white sm:bottom-5 sm:left-6">{label}</p>
    </article>
  )
}

export default function About() {
  const root = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia(root)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tiles = root.current.querySelectorAll('.about-tile')
      gsap.fromTo(tiles, { y: 36, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out', clearProps: 'transform',
        scrollTrigger: { trigger: root.current, start: 'top 78%', once: true },
      })
      gsap.fromTo('.ghost', { xPercent: 20 }, {
        xPercent: -20, ease: 'none', scrollTrigger: { trigger: root.current, scrub: true },
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="about" ref={root} className="relative overflow-hidden px-5 py-20 sm:px-10 lg:py-32">
      <p className="ghost pointer-events-none absolute right-0 top-4 select-none text-[34vw] font-semibold leading-none text-ink/[0.04]" aria-hidden="true">OMS</p>
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div data-reveal>
          <p className="font-script text-6xl leading-[0.6]">About</p>
          <h2 className="font-serif text-6xl text-gold-grad xl:text-7xl">OM Shakti</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/70">
            OM Shakti Technical Services LLC is a multi-disciplinary technical services company in Dubai, delivering reliable construction, installation and maintenance solutions for residential, commercial and industrial spaces.
          </p>
          <div className="mt-8 inline-flex divide-x divide-white/40 rounded-2xl bg-gold-grad py-4 text-white">
            <span className="px-5">Construction<br />and Fit-Out</span>
            <span className="px-5">Installation and<br />Maintenance</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 [perspective:1200px] sm:auto-rows-[170px] sm:grid-cols-2 sm:gap-4">
          <PhotoTile
            src={ABOUT_IMAGES[0]}
            alt="Technical services work completed by OM Shakti"
            label="Technical Services"
            className="min-h-[220px] sm:row-span-2 sm:min-h-0"
          />
          {PILLARS.slice(0, 2).map(([title, text], index) => (
            <article key={title} className="about-tile flex min-h-[170px] flex-col justify-end rounded-3xl border border-ink/10 bg-white p-5 shadow-lg sm:p-6">
              <span className="text-sm font-semibold tracking-[0.2em] text-bronze">0{index + 1}</span>
              <h3 className="mt-2 text-xl font-semibold text-teal">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink/65">{text}</p>
            </article>
          ))}
          <PhotoTile
            src={ABOUT_IMAGES[1]}
            alt="OM Shakti project installation and maintenance"
            label="Installation & Maintenance"
            className="min-h-[170px]"
          />
          <article className="about-tile flex min-h-[170px] flex-col justify-end rounded-3xl border border-ink/10 bg-white p-5 shadow-lg sm:p-6">
            <span className="text-sm font-semibold tracking-[0.2em] text-bronze">03</span>
            <h3 className="mt-2 text-xl font-semibold text-teal">{PILLARS[2][0]}</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink/65">{PILLARS[2][1]}</p>
          </article>
          <PhotoTile
            src={ABOUT_IMAGES[2]}
            alt="OM Shakti technician delivering a technical service"
            label="Built for the Long Term"
            className="min-h-[180px] sm:col-span-2"
          />
        </div>
      </div>
    </section>
  )
}
