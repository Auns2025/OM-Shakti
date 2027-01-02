import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Strokes from './components/Strokes.jsx'
import BuildRoom from './components/BuildRoom.jsx'
import ExtraServices from './components/ExtraServices.jsx'
import Painting from './components/Painting.jsx'
import FAQ from './components/FAQ.jsx'
import Contact from './components/Contact.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 50, opacity: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })
    })
    document.fonts.ready.then(() => ScrollTrigger.refresh())
    return () => mm.revert()
  }, [])

  return (
    <main>
      <Hero />
      <About />
      <Strokes />
      <BuildRoom />
      <ExtraServices />
      <Painting />
      <FAQ />
      <Contact />
    </main>
  )
}
