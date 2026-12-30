import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Custom Images
import hvacCeilingImg from '../assets/HVAC Technician Servicing Ceiling Cassette-1.jpg'
import chillerRoomImg from '../assets/Modern Blue Chiller Mechanical Room-2.jpg'
import commercialKitchenImg from '../assets/Stainless Steel Commercial Kitchen-3.jpg'
import blueprintWorkspaceImg from '../assets/Architectural Blueprint Workspace-4.jpg'
import glassOfficeImg from '../assets/Modern Glass Office with Palm Landscaping-5.jpg'
import pressureGaugeImg from '../assets/Industrial Pressure Gauge and Valve Assembly-6.jpg'

gsap.registerPlugin(ScrollTrigger)

const PILLARS = [
  {
    title: 'Multi-Disciplinary Expertise',
    text: 'Fit-out, MEP and maintenance works under one team.',
    icon: 'settings',
    image: blueprintWorkspaceImg,
  },
  {
    title: 'Project-Focused Execution',
    text: 'Practical, timely and quality-driven delivery.',
    icon: 'layers',
    image: glassOfficeImg,
  },
  {
    title: 'Reliable Technical Support',
    text: 'Long-term maintenance for optimal performance.',
    icon: 'shield',
    image: pressureGaugeImg,
  },
]

function FeatureIcon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7"
      aria-hidden="true"
    >
      {name === 'settings' && (
        <>
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" />
          <circle cx="12" cy="12" r="7" />
          <circle cx="12" cy="12" r="3" />
        </>
      )}

      {name === 'layers' && (
        <>
          <path d="m12 3 10 5-10 5L2 8l10-5Z" />
          <path d="m2 12 10 5 10-5" />
          <path d="m2 16 10 5 10-5" />
        </>
      )}

      {name === 'shield' && (
        <>
          <path d="M12 2 3 6v6c0 5 9 10 9 10s9-5 9-10V6l-9-4Z" />
          <path d="m8 12 3 3 5-6" />
        </>
      )}
    </svg>
  )
}

function PhotoTile({ src, label, className = '' }) {
  return (
    <article
      className={`
        about-tile group relative isolate
        overflow-hidden rounded-[18px]
        border-2 border-[#d6aa54]
        bg-[#f5f1e9]
        shadow-[0_8px_24px_rgba(0,0,0,0.08)]
        ${className}
      `}
    >
      <img
        src={src}
        alt={label}
        loading="lazy"
        decoding="async"
        className="
          absolute inset-0 h-full w-full
          object-cover transition-transform
          duration-700 ease-out
          motion-safe:group-hover:scale-105
        "
      />

      <div
        className="
          absolute inset-0
          bg-gradient-to-t
          from-black/65 via-black/5
          to-transparent
        "
      />

      <div
        className="
          absolute inset-x-0 bottom-0
          flex items-center gap-2 p-3
        "
      >
        <span className="h-4 w-[3px] shrink-0 bg-[#e2bd75]" />
        <p className="text-[11px] font-bold tracking-wide text-white sm:text-xs">
          {label}
        </p>
      </div>
    </article>
  )
}

function PillarCard({ number, title, text, image, className = '' }) {
  return (
    <article
      className={`
        about-tile group relative isolate
        overflow-hidden rounded-[18px]
        border-2 border-[#d6aa54]/75
        bg-gradient-to-r from-white via-white/95 to-[#f5f1e9]
        p-3.5 shadow-[0_6px_20px_rgba(0,0,0,0.05)]
        sm:p-4
        ${className}
      `}
    >
      {/* Right-side background image with soft fade */}
      {image && (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="
            pointer-events-none absolute
            inset-y-0 right-0 h-full w-[45%]
            object-cover object-center
            opacity-40 transition-transform
            duration-700 ease-out
            motion-safe:group-hover:scale-105
            [mask-image:linear-gradient(to_left,black_35%,transparent_100%)]
            [-webkit-mask-image:linear-gradient(to_left,black_35%,transparent_100%)]
          "
        />
      )}

      {/* Soft white gradient for text legibility */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-gradient-to-r
          from-white via-white/85 to-white/25
        "
      />

      <div className="relative z-10 max-w-[65%]">
        <div className="flex items-center gap-2">
          <span className="font-serif text-base font-bold leading-none text-[#a9761c]">
            {number}
          </span>
          <span className="h-[1.5px] w-6 bg-[#b9882d]" />
        </div>

        <h3 className="mt-1 font-serif text-[15px] font-bold leading-[1.15] text-[#142235] sm:text-base">
          {title}
        </h3>

        <p className="mt-1 text-[10px] leading-snug text-ink/70 sm:text-[11px]">
          {text}
        </p>
      </div>
    </article>
  )
}

export default function About() {
  const root = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia(root)

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const section = root.current

        gsap.fromTo(
          section.querySelectorAll('.about-reveal'),
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.13,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 78%',
              once: true,
            },
          }
        )

        gsap.fromTo(
          section.querySelectorAll('.about-tile'),
          {
            y: 30,
            opacity: 0,
            scale: 0.98,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: section,
              start: 'top 75%',
              once: true,
            },
          }
        )

        gsap.fromTo(
          section.querySelector('.about-main-image'),
          {
            clipPath: 'inset(6% 0% 6% 0% round 36px)',
          },
          {
            clipPath: 'inset(0% 0% 0% 0% round 18px)',
            duration: 1.2,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              once: true,
            },
          }
        )
      }
    )

    return () => mm.revert()
  }, [])

  return (
    <section
      id="about"
      ref={root}
      className="
        relative isolate overflow-hidden
        bg-[#f5f1e9]
        px-5 py-16
        sm:px-8
        lg:px-12 lg:py-24
      "
    >
      {/* Subtle gold decorative curves ONLY */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 850"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M-100 210C180 180 160 0 450-100"
          stroke="#c6a05a"
          strokeWidth="1"
          opacity=".35"
        />
        <path
          d="M800 900C950 650 1230 760 1510 570"
          stroke="#c6a05a"
          strokeWidth="2"
          opacity=".45"
        />
      </svg>

      {/* Light background watermark */}
      <span
        aria-hidden="true"
        className="
          pointer-events-none absolute
          left-0 top-0 select-none
          font-serif text-[23vw]
          leading-none text-[#142235]/[0.025]
        "
      >
        OMS
      </span>

      {/* Main Content Container */}
      <div
        className="
          relative z-10 mx-auto grid
          max-w-[1280px]
          items-stretch
          gap-10
          lg:grid-cols-[0.9fr_1.15fr]
          lg:gap-10
          xl:gap-14
        "
      >
        {/* ================= LEFT CONTENT ================= */}
        <div className="relative z-10 flex flex-col justify-center">
          <div className="about-reveal mb-5 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-gradient-to-r from-[#805013] to-[#d8b66d]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#92651c]">
              Who We Are
            </span>
          </div>

          <p className="about-reveal font-script text-4xl leading-none text-[#142235] sm:text-5xl">
            About
          </p>

          <h2
            className="
              about-reveal mt-1
              font-serif
              text-[clamp(40px,4.5vw,72px)]
              leading-[1.05]
              tracking-[-0.045em]
              text-gold-grad
            "
          >
            OM Shakti
          </h2>

          <p
            className="
              about-reveal mt-5
              max-w-[480px]
              text-[14px] leading-[1.8]
              text-ink/70
              sm:text-[15px] xl:text-base
            "
          >
            OM Shakti Technical Services LLC is a multi-disciplinary technical
            services company in Dubai, delivering reliable construction,
            installation and maintenance solutions for residential, commercial
            and industrial spaces.
          </p>

          {/* Three feature cards */}
          <div className="mt-7 grid grid-cols-3 gap-2.5 sm:gap-3">
            {PILLARS.map((item) => (
              <article
                key={item.title}
                className="
                  about-tile group
                  flex flex-col items-center
                  rounded-xl
                  border border-[#c6a05a]/35
                  bg-white/70
                  px-2 py-4 text-center
                  shadow-sm
                  backdrop-blur-sm
                  transition-colors duration-300
                  hover:bg-white
                  sm:px-3 sm:py-5
                "
              >
                <div
                  className="
                    mb-3 text-[#9b6a20]
                    transition-transform
                    duration-300
                    motion-safe:group-hover:-translate-y-1
                  "
                >
                  <FeatureIcon name={item.icon} />
                </div>

                <h3 className="text-[11px] font-bold leading-snug text-[#142235] sm:text-xs">
                  {item.title}
                </h3>

                <p className="mt-1.5 hidden text-[10px] leading-relaxed text-ink/60 xl:block">
                  {item.text}
                </p>
              </article>
            ))}
          </div>

          {/* Service summary */}
          <div
            className="
              about-reveal mt-6 inline-flex
              divide-x divide-[#c6a05a]/40
              text-[11px] font-medium
              text-[#805013] sm:text-xs
            "
          >
            <span className="pr-3">Construction & Fit-Out</span>
            <span className="pl-3">Installation & Maintenance</span>
          </div>
        </div>

        {/* ================= RIGHT PHOTOGRAPHIC COMPOSITION (Image Aligned) ================= */}
        <div
          className="
            relative grid
            grid-cols-1
            gap-3.5
            sm:grid-cols-[1.12fr_0.88fr]
            sm:auto-rows-[1fr]
          "
        >
          {/* ROW 1 & 2 LEFT: Technical Services (tall photo spanning 2 rows) */}
          <div
            className="
              about-main-image
              relative min-h-[240px]
              overflow-hidden rounded-[20px]
              border-2 border-[#d6aa54]
              bg-[#f5f1e9]
              shadow-[0_10px_28px_rgba(0,0,0,0.10)]
              sm:row-span-2
            "
          >
            <img
              src={hvacCeilingImg}
              alt="HVAC technician servicing a ceiling air conditioning unit"
              loading="lazy"
              decoding="async"
              className="
                absolute inset-0 h-full w-full
                object-cover object-center
                transition-transform duration-700
                motion-safe:hover:scale-105
              "
            />

            <div
              className="
                absolute inset-0
                bg-gradient-to-t
                from-black/65 via-transparent to-transparent
              "
            />

            <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-3.5">
              <span className="h-4 w-[3px] shrink-0 bg-[#e2bd75]" />
              <p className="text-[11px] font-bold tracking-wide text-white sm:text-xs">
                Technical Services
              </p>
            </div>
          </div>

          {/* ROW 1 & 2 RIGHT: Stacked 01 & 02 cards aligned perfectly to the tall photo height */}
          <div className="grid grid-cols-1 gap-3.5 sm:row-span-2">
            <PillarCard
              number="01"
              title={PILLARS[0].title}
              text={PILLARS[0].text}
              image={PILLARS[0].image}
              className="h-full min-h-[115px]"
            />
            <PillarCard
              number="02"
              title={PILLARS[1].title}
              text={PILLARS[1].text}
              image={PILLARS[1].image}
              className="h-full min-h-[115px]"
            />
          </div>

          {/* ROW 3 LEFT: Installation & Maintenance (matched height with 03) */}
          <PhotoTile
            src={chillerRoomImg}
            label="Installation & Maintenance"
            className="min-h-[125px]"
          />

          {/* ROW 3 RIGHT: 03 Reliable Technical Support */}
          <PillarCard
            number="03"
            title={PILLARS[2].title}
            text={PILLARS[2].text}
            image={PILLARS[2].image}
            className="min-h-[125px]"
          />

          {/* ROW 4 FULL WIDTH: Built for the Long Term */}
          <PhotoTile
            src={commercialKitchenImg}
            label="Built for the Long Term"
            className="min-h-[125px] sm:col-span-2"
          />
        </div>
      </div>
    </section>
  )
}