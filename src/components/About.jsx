import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import wheel from '../assets/wheel.jpg'

const PILLARS = [
  ['Multi-Disciplinary Expertise', 'Covering fit-out, MEP and maintenance works'],
  ['Project-Focused Execution', 'Practical, timely and quality-driven delivery'],
  ['Reliable Technical Support', 'Long-term maintenance for optimal performance'],
]

export default function About() {
  const root = useRef(null)
  useEffect(() => {
    const mm = gsap.matchMedia(root)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.wheel', { rotationY: -55, rotationX: 20, scale: 0.8 }, {
        rotationY: 0, rotationX: 0, scale: 1, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top 90%', end: 'center 55%', scrub: 1 },
      })
      gsap.fromTo('.ghost', { xPercent: 20 }, { xPercent: -20, ease: 'none', scrollTrigger: { trigger: root.current, scrub: true } })
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="about" ref={root} className="relative overflow-hidden py-20 lg:py-32 px-5 sm:px-10">
      <p className="ghost absolute top-4 right-0 font-semibold text-[34vw] leading-none text-ink/[0.04] select-none pointer-events-none" aria-hidden="true">OMS</p>
      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.15fr_0.9fr] gap-12 items-center">
        <div data-reveal>
          <p className="font-script text-6xl leading-[0.6]">About</p>
          <h2 className="font-serif text-6xl xl:text-7xl text-gold-grad">OM Shakti</h2>
          <p className="mt-6 text-lg text-ink/70 leading-relaxed">
            OM Shakti Technical Services LLC is a multi-disciplinary technical services company in Dubai, delivering reliable construction, installation and maintenance solutions for residential, commercial and industrial spaces.
          </p>
          <div className="mt-8 inline-flex divide-x divide-white/40 rounded-2xl bg-gold-grad text-white py-4">
            <span className="px-5">Construction<br />and Fit-Out</span>
            <span className="px-5">Installation and<br />Maintenance</span>
          </div>
        </div>
        <div className="[perspective:1200px]">
          <div className="wheel relative mx-auto max-w-[520px] aspect-square rounded-full p-2 sm:p-3 bg-gradient-to-br from-gold via-white to-bronze shadow-[0_50px_80px_-30px_rgba(90,48,0,.55)]">
            <img src={wheel} alt="Painting, electrical, HVAC, joinery, tiling, plumbing and kitchen works around the Dubai skyline" className="w-full h-full rounded-full object-cover" />
          </div>
        </div>
        <ul className="divide-y divide-ink/10">
          {PILLARS.map(([a, b]) => (
            <li key={a} data-reveal className="py-6">
              <h3 className="text-xl font-semibold text-teal">{a}</h3>
              <p className="mt-1 text-ink/65">{b}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
