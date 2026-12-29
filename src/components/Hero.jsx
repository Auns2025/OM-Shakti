import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import logo from '../assets/logo.png'
import heroImg from '../assets/hero.jpg'
import { NAV } from '../config.js'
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
    <section id="home" ref={root} className="min-h-svh p-2 sm:p-4 bg-sand flex">
      <div className="relative flex flex-col w-full max-w-[1600px] mx-auto rounded-[26px] sm:rounded-[36px] bg-white p-2 sm:p-4 shadow-2xl shadow-cocoa/15">
        {/* NAV: logo tab | curved centre tab | CTA */}
        <header className="h-nav relative z-30 flex items-center justify-between gap-3 h-16 lg:h-[76px] px-1 sm:px-3 pb-2">
          <a href="#home" className="shrink-0"><img src={logo} alt="OM Shakti Technical Services" className="h-11 sm:h-14 w-auto" /></a>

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
            <a href="#contact" className="hidden sm:inline-flex items-center h-12 px-7 rounded-full bg-ink text-white text-sm font-medium hover:bg-cocoa transition-colors">Get a Quote</a>
            <a href="#contact" aria-label="Contact us" className="hidden sm:grid place-items-center w-12 h-12 rounded-full bg-ink text-white hover:bg-cocoa hover:rotate-45 transition-all"><Arrow /></a>
            <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu" className="lg:hidden grid place-items-center w-11 h-11 rounded-full bg-gold text-ink text-xl">{open ? '✕' : '☰'}</button>
          </div>

          {open && (
            <ul className="lg:hidden absolute top-full inset-x-0 rounded-3xl bg-ink text-white p-3 shadow-2xl">
              {NAV.map(([label, id]) => (
                <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className="block px-5 py-3 rounded-2xl hover:bg-white/10">{label}</a></li>
              ))}
            </ul>
          )}
        </header>

        {/* STAGE */}
        <div className="h-stage relative flex-1 flex flex-col [perspective:1400px]">
          <div className="h-tilt tilt relative flex-1 flex flex-col rounded-[22px] sm:rounded-[30px] bg-cream lg:min-h-[560px]">
            <div className="h-photo relative shrink-0 h-[38svh] sm:h-[48svh] min-h-[250px] max-h-[620px] lg:absolute lg:right-0 lg:inset-y-0 lg:h-full lg:max-h-none lg:left-[32%] overflow-hidden rounded-[22px] sm:rounded-[30px]" style={{ clipPath: 'inset(0 0 0 0)' }}>
              <div className="h-pan absolute -inset-x-4 -inset-y-0">
                <img src={heroImg} alt="OM Shakti technicians painting and tiling an interior" className="h-img w-full h-full object-cover object-[75%_45%]" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-transparent lg:bg-gradient-to-r lg:via-cream/10 lg:via-35%" />
            </div>

            <div className="relative z-10 flex-1 flex flex-col justify-center px-5 sm:px-10 lg:px-16 -mt-8 lg:mt-0 lg:pt-10 pb-6 lg:pb-10 [transform:translateZ(40px)]">
              <p className="h-fade flex items-center gap-4 text-[11px] sm:text-[13px] tracking-[0.2em] sm:tracking-[0.3em] uppercase text-ink/70">
                Dubai Technical Services <span className="h-px w-12 sm:w-20 bg-bronze" />
              </p>
              <h1 className="mt-4 font-serif leading-[1.02] text-[clamp(2.7rem,6.2vw,6.2rem)]">
                <span className="h-line block overflow-hidden pb-1"><span className="block">Built Right.</span></span>
                <span className="h-line block overflow-hidden pb-2"><span className="block text-gold-grad">Kept Running.</span></span>
              </h1>
              <p className="h-fade mt-4 max-w-md text-base sm:text-lg text-ink/70 leading-relaxed">
                Complete technical solutions for construction, installation and maintenance of homes, offices and industrial spaces.
              </p>
              <div className="h-fade mt-7">
                <a href="#contact" className="group inline-flex items-center gap-6 rounded-full bg-gold-grad pl-8 pr-2 py-2 text-white font-medium shadow-lg shadow-cocoa/30 hover:shadow-xl hover:-translate-y-0.5 transition-all">
                  Book a Service
                  <span className="grid place-items-center w-11 h-11 rounded-full bg-white text-ink group-hover:rotate-45 transition-transform"><Arrow /></span>
                </a>
              </div>
              <ul className="h-fade mt-8 lg:mt-14 flex flex-col sm:flex-row gap-4 sm:gap-0 sm:divide-x sm:divide-ink/15">
                {FEATURES.map(([a, b, d]) => (
                  <li key={a} className="flex items-center gap-3 sm:px-5 sm:first:pl-0">
                    <svg className="w-7 h-7 shrink-0 text-cocoa" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
                    <span className="leading-tight"><b className="block text-sm font-semibold">{a}</b><span className="text-xs text-ink/60">{b}</span></span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="h-fade absolute z-20 right-2 top-2 w-20 h-20 sm:w-36 sm:h-36 lg:top-auto lg:right-4 lg:bottom-4 lg:w-48 lg:h-48 [transform:translateZ(80px)]">
              <Medallion3D />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
