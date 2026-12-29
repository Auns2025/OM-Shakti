import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import painter from '../assets/painter.jpg'
import a from '../assets/exterior.jpg'
import b from '../assets/interior.jpg'
import c from '../assets/roller.jpg'

export default function Painting() {
  const root = useRef(null)
  useEffect(() => {
    const mm = gsap.matchMedia(root)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.wipe', { clipPath: 'inset(100% 0 0 0)' }, {
        clipPath: 'inset(0% 0 0 0)', ease: 'none',
        scrollTrigger: { trigger: '.wipe', start: 'top 85%', end: 'top 25%', scrub: 1 },
      })
      gsap.fromTo('.bar', { top: '100%' }, {
        top: '0%', ease: 'none',
        scrollTrigger: { trigger: '.wipe', start: 'top 85%', end: 'top 25%', scrub: 1 },
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="painting" ref={root} className="relative bg-ink text-white py-20 lg:py-28 px-5 sm:px-10 overflow-hidden">
      <div className="hidden lg:block absolute inset-y-0 left-0 w-[18%] bg-gradient-to-b from-[#e2bd72] to-[#8a6428]" aria-hidden="true" />
      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-20 items-center">
        <div className="relative max-w-md w-full mx-auto">
          <div className="wipe" style={{ clipPath: 'inset(0 0 0 0)' }}>
            <img src={painter} alt="OM Shakti painter rolling an exterior wall" loading="lazy" className="w-full aspect-[3/4] object-cover" />
          </div>
          <div className="bar absolute -inset-x-3 top-0 h-3 rounded-full bg-gold shadow-[0_0_30px_#f2c200]" aria-hidden="true" />
        </div>
        <div data-reveal>
          <p className="font-script text-7xl leading-[0.6]">Painting</p>
          <h2 className="font-serif text-5xl sm:text-7xl text-gold-light">Contracting</h2>
          <p className="mt-5 text-lg text-white/75 max-w-lg">Professional painting solutions that refresh, protect and enhance the appearance of your spaces.</p>
          <ul className="mt-8 grid grid-cols-3 divide-x divide-bronze text-sm sm:text-base">
            {['Interior & Exterior Painting', 'Surface Preparation', 'Long-Lasting Finishes'].map((t) => <li key={t} className="px-3 sm:px-5 first:pl-0">{t}</li>)}
          </ul>
          <div className="mt-10 grid grid-cols-3 gap-2 sm:gap-3 [perspective:900px]">
            {[[a, 'White villa exterior'], [b, 'Painted corridor with cove lighting'], [c, 'Paint roller on textured wall']].map(([src, alt]) => (
              <img key={alt} src={src} alt={alt} loading="lazy" className="aspect-square object-cover transition duration-500 hover:[transform:rotateY(-12deg)_rotateX(8deg)_scale(1.08)]" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
