import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import engineer from '../assets/Technician Servicing a Ceiling Cassette AC-2.jpg'
import facilityMontage from '../assets/Technician Repairing Commercial Refrigerator Compressor-1.jpg'
import hvacTechnician from '../assets/Technician Checks Chiller Gauges in Dubai-3.jpg'

const FEATURED_SERVICES = [
  {
    title: 'Electrical Installation & Maintenance',
    description: 'From new installations and fixture upgrades to fault repairs, our technicians keep electrical systems dependable and ready for daily use.',
    highlights: ['Electrical Installations', 'Fault Repairs', 'Planned Maintenance'],
    image: engineer,
    imageAlt: 'OM SHAKTI technician in a navy uniform inspecting building services',
    imagePosition: 'center 62%',
  },
  {
    title: 'Commercial Kitchen Equipment Maintenance',
    description: 'Planned servicing and responsive repairs for commercial cooking, refrigeration and food-preparation equipment help keep kitchens running smoothly.',
    highlights: ['Cooking Equipment', 'Scheduled Servicing', 'Repair Support'],
    image: facilityMontage,
    imageAlt: 'Navy-uniformed technicians supporting commercial kitchen and facility services',
    imagePosition: '72% center',
  },
  {
    title: 'Chillers & Refrigeration Services',
    description: 'Servicing, diagnostics and repairs for chillers and refrigeration systems help maintain reliable cooling and consistent temperature control.',
    highlights: ['Chiller Servicing', 'Refrigeration Repairs', 'System Maintenance'],
    image: hvacTechnician,
    imageAlt: 'Technician in a navy uniform servicing a ceiling air-conditioning unit',
    imagePosition: 'center 45%',
  },
]

export default function Painting() {
  const root = useRef(null)
  const swipeStart = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const activeService = FEATURED_SERVICES[activeIndex]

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

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting)
    }, { threshold: 0.25 })
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const mm = gsap.matchMedia(root)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(root.current.querySelector('.service-slide-image'), {
        opacity: 0.7,
        scale: 1.035,
      }, {
        opacity: 1,
        scale: 1,
        duration: 0.65,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      })
      gsap.fromTo(root.current.querySelector('.service-slide-content'), {
        opacity: 0,
        y: 14,
      }, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
    })
    return () => mm.revert()
  }, [activeIndex])

  useEffect(() => {
    const mm = gsap.matchMedia(root)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (isPaused || !isVisible) return
      const timer = gsap.delayedCall(6, () => {
        setActiveIndex((current) => (current + 1) % FEATURED_SERVICES.length)
      })
      return () => timer.kill()
    })
    return () => mm.revert()
  }, [activeIndex, isPaused, isVisible])

  const showService = (index) => {
    setActiveIndex((index + FEATURED_SERVICES.length) % FEATURED_SERVICES.length)
  }

  const handleSwipeStart = (event) => {
    if (event.pointerType !== 'mouse') swipeStart.current = event.clientX
  }

  const handleSwipeEnd = (event) => {
    if (swipeStart.current === null) return
    const distance = event.clientX - swipeStart.current
    swipeStart.current = null
    if (Math.abs(distance) > 50) showService(activeIndex + (distance < 0 ? 1 : -1))
  }

  return (
    <section
      id="painting"
      ref={root}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false)
      }}
      className="relative bg-ink text-white py-20 lg:py-28 px-5 sm:px-10 overflow-hidden"
    >
      <div className="hidden lg:block absolute inset-y-0 left-0 w-[18%] bg-gradient-to-b from-[#e2bd72] to-[#8a6428]" aria-hidden="true" />
      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-20 items-center">
        <div className="relative max-w-md w-full mx-auto">
          <div
            className="wipe touch-pan-y"
            style={{ clipPath: 'inset(0 0 0 0)' }}
            onPointerDown={handleSwipeStart}
            onPointerUp={handleSwipeEnd}
            onPointerCancel={() => { swipeStart.current = null }}
          >
            <img
              src={activeService.image}
              alt={activeService.imageAlt}
              loading="lazy"
              style={{ objectPosition: activeService.imagePosition }}
              className="service-slide-image w-full aspect-[3/4] object-cover"
            />
          </div>
          <div className="bar absolute -inset-x-3 top-0 h-3 rounded-full bg-gold shadow-[0_0_30px_#f2c200]" aria-hidden="true" />
        </div>
        <div data-reveal>
          <div className="service-slide-content">
            <p className="font-script text-7xl leading-[0.6]">Technical</p>
            <h2 className="font-serif text-5xl sm:text-7xl text-gold-light">{activeService.title}</h2>
            <p className="mt-5 text-lg text-white/75 max-w-lg">{activeService.description}</p>
          </div>
          <ul className="mt-8 grid grid-cols-3 divide-x divide-bronze text-sm sm:text-base">
            {activeService.highlights.map((highlight) => (
              <li key={highlight} className="px-3 sm:px-5 first:pl-0">{highlight}</li>
            ))}
          </ul>
          <div className="mt-10 grid grid-cols-3 gap-2 sm:gap-3 [perspective:900px]">
            {FEATURED_SERVICES.map((service, index) => (
              <button
                key={service.title}
                type="button"
                aria-label={`Show ${service.title}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={() => showService(index)}
                className={`overflow-hidden transition duration-300 hover:[transform:rotateY(-12deg)_rotateX(8deg)_scale(1.08)] ${index === activeIndex ? 'ring-2 ring-gold ring-offset-2 ring-offset-ink' : 'opacity-70 hover:opacity-100'}`}
              >
                <img
                  src={service.image}
                  alt=""
                  loading="lazy"
                  style={{ objectPosition: service.imagePosition }}
                  className="aspect-square w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
