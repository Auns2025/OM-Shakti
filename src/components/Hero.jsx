import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import logo from '../assets/logo.png'
import { HERO_IMAGE } from '../assets/images.js'
import DubaiFacilityImage from '../assets/Dubai Facility Services Montage.png'
import { CONTACT, NAV } from '../config.js'
import heroMobile from '../assets/hero.jpg'
import Medallion3D from './Medallion3D.jsx'

const Arrow = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>
)

const FEATURES = [
  ['Multi-Disciplinary', 'Fit-out, MEP & maintenance', 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z'],
  ['Quality-Driven', 'Timely project delivery', 'M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6zM9 12l2 2 4-4'],
  ['Long-Term Support', 'Reliable maintenance', 'M14 7a4 4 0 0 0-5 5l-6 6 3 3 6-6a4 4 0 0 0 5-5l-3 3-3-3z'],
]

export default function Hero() {
  const root = useRef(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const mm = gsap.matchMedia(root)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.from('.h-nav > *', { y: -30, opacity: 0, stagger: 0.08, duration: 0.8 })
        .from('.h-photo', { clipPath: 'inset(0 0 0 100%)', duration: 1.4, ease: 'power4.inOut' }, 0.1)
        .from('.h-img', { scale: 1.35, duration: 2.2 }, 0.1)
        .from('.h-line > span', { yPercent: 115, rotate: 4, stagger: 0.14, duration: 1.1 }, 0.5)
        .from('.h-fade', { y: 24, opacity: 0, stagger: 0.1, duration: 0.8 }, 0.8)
    })

    // scroll parallax (tablet and desktop only, so the mobile photo is never cut)
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.to('.h-img', {
        yPercent: 8, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    })

    // 3D mouse parallax (desktop pointers only)
    mm.add('(pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const card = root.current.querySelector('.h-stage')
      const rx = gsap.quickTo('.h-tilt', 'rotationX', { duration: 0.9, ease: 'power3' })
      const ry = gsap.quickTo('.h-tilt', 'rotationY', { duration: 0.9, ease: 'power3' })
      const px = gsap.quickTo('.h-pan', 'x', { duration: 1.1, ease: 'power3' })
      const move = (e) => {
        const r = card.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width - 0.5
        const y = (e.clientY - r.top) / r.height - 0.5
        rx(-y * 5); ry(x * 7); px(-x * 24)
      }
      const leave = () => { rx(0); ry(0); px(0) }
      card.addEventListener('pointermove', move)
      card.addEventListener('pointerleave', leave)
      return () => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', leave) }
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="home" ref={root} className="min-h-svh p-0 md:p-4 bg-sand flex">
      <div className="relative flex flex-col w-full max-w-[1600px] mx-auto overflow-x-clip bg-cream md:overflow-visible md:rounded-[36px] md:bg-white md:p-4 md:shadow-2xl md:shadow-cocoa/15">
        {/* NAV: logo tab | curved centre tab | CTA */}
        <header className="h-nav relative z-30 flex items-center justify-between gap-3 h-20 md:h-16 lg:h-[76px] px-5 md:px-3 md:pb-2 max-md:bg-white max-md:border-b max-md:border-ink/5">
          {/* Mobile & Desktop Logo */}
          <a href="#home" className="shrink-0 flex items-center gap-3">
            <img src={logo} alt="OM Shakti Technical Services" className="h-12 w-12 md:h-14 md:w-auto rounded-full object-contain max-md:bg-ink max-md:p-1" />
            <div className="flex flex-col leading-none md:hidden">
              <span className="text-[15px] font-extrabold tracking-tight text-ink">OM SHAKTI</span>
              <span className="text-[8.5px] font-semibold tracking-[0.12em] text-ink/80 mt-0.5">TECHNICAL SERVICES</span>
            </div>
          </a>

          <nav className="hidden lg:flex relative self-stretch flex-1 max-w-[760px] -mt-4 items-center justify-center">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 760 90" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 0H760C720 0 718 90 670 90H90C42 90 40 0 0 0Z" fill="#f4f1ea" />
            </svg>
            <ul className="relative flex gap-5 xl:gap-10 pt-2 text-[15px] font-medium">
              {NAV.map(([label, id]) => (
                <li key={id}><a href={`#${id}`} className="relative py-1 whitespace-nowrap after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-bronze after:transition-all hover:after:w-full">{label}</a></li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href="#contact" className="hidden md:inline-flex items-center h-12 px-7 rounded-full bg-ink text-white text-sm font-medium hover:bg-cocoa transition-colors">Get a Quote</a>
            <a href="#contact" aria-label="Contact us" className="hidden md:grid place-items-center w-12 h-12 rounded-full bg-ink text-white hover:bg-cocoa hover:rotate-45 transition-all"><Arrow /></a>
            <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu" className="lg:hidden grid place-items-center w-11 h-11 rounded-full bg-gold text-ink text-xl max-md:bg-transparent max-md:text-ink max-md:text-3xl">{open ? '✕' : '☰'}</button>
          </div>

          {open && (
            <ul className="lg:hidden absolute top-full inset-x-3 md:inset-x-0 rounded-3xl bg-ink text-white p-3 shadow-2xl z-50">
              {NAV.map(([label, id]) => (
                <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className="block px-5 py-3 rounded-2xl hover:bg-white/10">{label}</a></li>
              ))}
            </ul>
          )}
        </header>

        {/* STAGE */}
        <div className="h-stage relative flex-1 flex flex-col [perspective:1400px]">
          <div className="h-tilt tilt relative flex-1 flex flex-col bg-cream md:rounded-[30px] lg:min-h-[560px] max-md:bg-[#F6F3EE] max-md:justify-between max-md:overflow-hidden max-md:rounded-b-[28px]">
            {/* PHOTO */}
            <div
              className="h-photo order-2 relative mt-auto overflow-hidden max-md:h-[44svh] max-md:min-h-[300px] md:mt-0 md:order-none md:flex-none md:h-[48svh] md:min-h-[250px] md:max-h-[620px] md:rounded-[30px] lg:absolute lg:right-0 lg:inset-y-0 lg:h-full lg:max-h-none lg:left-[32%]"
              style={{ clipPath: 'inset(0 0 0 0)' }}
            >
              <div className="h-pan relative h-full md:absolute md:-inset-x-4 md:inset-y-0">
                <picture className="contents">
                  <source media="(max-width: 767px)" srcSet={heroMobile} />
                  <img
                    src={DubaiFacilityImage}
                    alt="OM Shakti technical services project"
                    className="h-img block w-full h-full object-cover object-[68%_35%] md:h-full md:object-cover md:object-[72%_45%] lg:object-[75%_45%]"
                  />
                </picture>
              </div>

              {/* Desktop gradient overlay */}
              <div className="absolute inset-0 hidden bg-gradient-to-t from-cream via-transparent to-transparent md:block md:via-cream/35 lg:bg-gradient-to-r lg:from-cream lg:via-cream/60 lg:via-35% lg:to-transparent" />
              <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#F6F3EE] to-transparent md:hidden" />

              {/* Mobile curved gold bottom border matching reference image */}
              <svg
                className="absolute inset-x-0 -bottom-1 z-10 h-16 w-full md:hidden"
                viewBox="0 0 400 64"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="hero-gold" x1="0" x2="1">
                    <stop offset="0" stopColor="#c9972c" />
                    <stop offset="0.5" stopColor="#e7c368" />
                    <stop offset="1" stopColor="#b8861b" />
                  </linearGradient>
                </defs>
                <path d="M0 10C110 62 290 62 400 8V64H0Z" fill="#F6F3EE" />
                <path d="M0 10C110 62 290 62 400 8" fill="none" stroke="url(#hero-gold)" strokeWidth="7" />
              </svg>
            </div>

            {/* TEXT CONTENT */}
            <div className="order-1 relative z-10 flex flex-col justify-start px-6 pb-2 pt-6 max-md:bg-[#F6F3EE] md:order-none md:flex-1 md:justify-center md:px-10 md:-mt-8 lg:mt-0 lg:px-16 lg:pt-10 lg:pb-10 [transform:translateZ(40px)]">
              <p className="h-fade flex items-center gap-3 text-[11px] tracking-[0.18em] uppercase text-ink/75 md:gap-4 md:text-[13px] md:tracking-[0.3em]">
                Dubai Technical Services <span className="h-px w-10 shrink-0 bg-bronze md:w-20" />
              </p>

              <h1 className="mt-3 font-serif leading-[1.02] max-md:font-bold text-[clamp(2.3rem,11.5vw,3.75rem)] md:mt-4 md:text-[clamp(2.7rem,6.2vw,6.2rem)]">
                <span className="h-line block overflow-hidden pb-1">
                  <span className="block whitespace-nowrap text-ink">Built Right.</span>
                </span>
                <span className="h-line block overflow-hidden pb-2">
                  <span className="block whitespace-nowrap text-gold-grad">Kept Running.</span>
                </span>
              </h1>

              <p className="h-fade mt-3 max-w-[340px] text-[15px] leading-relaxed text-ink/75 md:max-w-md md:text-base md:mt-4 md:text-lg">
                Complete technical solutions for construction, installation and maintenance of homes, offices and industrial spaces.
              </p>

              {/* Buttons */}
              <div className="h-fade mt-5 flex flex-nowrap items-center gap-3 md:mt-7 md:flex-wrap md:gap-x-5 md:gap-y-3">
                <a
                  href="#contact"
                  className="group inline-flex shrink-0 items-center gap-6 rounded-full bg-gold-grad py-1.5 pl-6 pr-1.5 text-sm font-medium text-white shadow-lg shadow-cocoa/30 transition-all hover:-translate-y-0.5 hover:shadow-xl md:gap-6 md:py-2 md:pl-8 md:pr-2 md:text-base"
                >
                  Book a Service
                  <span className="grid place-items-center w-11 h-11 rounded-full bg-white text-ink group-hover:rotate-45 transition-transform">
                    <Arrow className="w-4 h-4 max-md:rotate-45" />
                  </span>
                </a>

                {/* Mobile-only phone circle button */}
                <a
                  href={`tel:${CONTACT.phone}`}
                  aria-label={`Call ${CONTACT.phone}`}
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ink text-ink transition-colors hover:bg-white md:hidden"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 4h3l2 5-2 1.5a15 15 0 0 0 5.5 5.5L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
                  </svg>
                </a>

                <a href={`tel:${CONTACT.phone}`} className="hidden min-h-11 items-center gap-2 font-medium text-ink hover:text-bronze md:inline-flex">
                  <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 4h3l2 5-2 1.5a15 15 0 0 0 5.5 5.5L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
                  </svg>
                  {CONTACT.phone}
                </a>
              </div>

              <ul className="h-fade mt-8 hidden flex-col gap-4 md:flex md:flex-row md:gap-0 md:divide-x md:divide-ink/15 lg:mt-14">
                {FEATURES.map(([a, b, d]) => (
                  <li key={a} className="flex items-center gap-3 sm:px-5 sm:first:pl-0">
                    <svg className="w-7 h-7 shrink-0 text-cocoa" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
                    <span className="leading-tight"><b className="block text-sm font-semibold">{a}</b><span className="text-xs text-ink/60">{b}</span></span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="h-fade absolute z-20 right-2 top-2 hidden w-20 h-20 md:block md:w-36 md:h-36 lg:top-auto lg:right-4 lg:bottom-4 lg:w-48 lg:h-48 [transform:translateZ(80px)]">
              <Medallion3D />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}