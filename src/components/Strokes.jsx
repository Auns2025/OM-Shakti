import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import painter from '../assets/interior.jpg'
import engineer from '../assets/engineer.jpg'
import wheel from '../assets/wheel.jpg'

const COLS = [
  { script: 'Fit-Out', title: '& Interiors', img: painter, color: '#8a5a00', items: ['Painting Contracting', 'Carpentry & Wood Flooring', 'Floor & Wall Tiling', 'False Ceiling & Partitions', 'Kitchens Installation'] },
  { script: 'MEP', title: 'Services', img: engineer, color: '#3d2000', items: ['AC, Ventilation & Air Filtration', 'Plumbing & Sanitary', 'Electrical Fittings & Fixtures', 'Electromechanical Equipment'] },
  { script: 'Install &', title: 'Maintain', img: wheel, color: '#1a494c', items: ['Steel Products Installation', 'Equipment Maintenance', 'Repairs & Servicing', 'Long-Term Support'] },
]

// Rough-edged paint stroke, generated so no two columns look identical
function stroke(seed) {
  let s = seed
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647
  const top = [], bottom = []
  for (let x = 0; x <= 100; x += 2) {
    top.push(`${x},${r() * r() * 4}`)
    bottom.push(`${100 - x},${100 - r() * r() * 5}`)
  }
  return `polygon(${[...top, ...bottom].map((p) => p.split(',').map((n) => n + '%').join(' ')).join(',')})`
}
const CLIPS = [11, 29, 47].map((n) => stroke(n * 7919))

export default function Strokes() {
  const root = useRef(null)
  useEffect(() => {
    const mm = gsap.matchMedia(root)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.stroke').forEach((el, i) => {
        gsap.from(el, {
          clipPath: 'inset(0 0 100% 0)', duration: 1.3, delay: (i % 3) * 0.18, ease: 'power3.inOut',
          scrollTrigger: { trigger: el.parentElement, start: 'top 80%', once: true },
        })
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="services" ref={root} className="bg-sand py-20 lg:py-28 px-5 sm:px-10">
      <div data-reveal className="text-center max-w-2xl mx-auto">
        <p className="font-script text-6xl leading-[0.6]">Our</p>
        <h2 className="font-serif text-6xl sm:text-7xl text-gold-grad">Services</h2>
        <p className="mt-4 text-ink/70 text-lg">A complete range of technical, installation and maintenance services for residential, commercial and industrial projects.</p>
      </div>
      <div className="mt-14 max-w-6xl mx-auto grid md:grid-cols-3 gap-8 md:gap-4 lg:gap-8">
        {COLS.map((c, i) => (
          <article key={c.script} className="group max-w-md w-full mx-auto">
            <div className="stroke h-full" style={{ clipPath: 'inset(0 0 0 0)' }}>
              <div className="h-full text-white px-5 lg:px-7 pt-16 pb-20 transition-transform duration-500 group-hover:-translate-y-1" style={{ clipPath: CLIPS[i], background: `linear-gradient(180deg, ${c.color}cc, ${c.color})` }}>
                <h3 className="leading-none">
                  <span className="block font-script text-6xl">{c.script}</span>
                  <span className="block font-serif text-3xl -mt-1">{c.title}</span>
                </h3>
                <div className="my-6 overflow-hidden shadow-2xl aspect-[4/3]">
                  <img src={c.img} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <ul className="space-y-2">
                  {c.items.map((t) => <li key={t} className="rounded-full bg-white/95 text-ink text-sm font-medium text-center px-3 py-2">{t}</li>)}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
