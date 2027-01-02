import { useState } from 'react'

const FAQS = [
  {
    question: 'What technical services does OM Shakti provide?',
    answer: 'We support residential, commercial and industrial spaces with MEP works, installation, repairs and building maintenance, as well as specialist support for HVAC and commercial kitchen equipment.',
  },
  {
    question: 'Do you install and maintain HVAC systems?',
    answer: 'Yes. Our HVAC services include air-conditioning, ventilation and air-filtration work, along with servicing and maintenance for cooling equipment such as chillers and cold rooms.',
  },
  {
    question: 'Can you arrange ongoing building maintenance?',
    answer: 'We provide building and equipment maintenance to help keep your property operating smoothly. The work can be planned around your site and its maintenance needs.',
  },
  {
    question: 'What is included in an Annual Maintenance Contract (AMC)?',
    answer: 'AMC support is tailored to your property and equipment. Contact our team to discuss the systems you need covered and a maintenance plan that suits your requirements.',
  },
  {
    question: 'Do you handle plumbing and sanitary work?',
    answer: 'Yes. We undertake plumbing and sanitary installations, including water-supply and drainage work and the fitting of sanitary fixtures.',
  },
  {
    question: 'Do you provide electrical installation, repairs and maintenance?',
    answer: 'Yes. Our electrical services cover fittings and fixtures, as well as related repair and maintenance work for residential, commercial and industrial spaces.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="bg-sand px-5 py-20 sm:px-10 lg:py-28">
      <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div data-reveal className="lg:sticky lg:top-12">
          <p className="font-script text-6xl leading-[0.6]">Here to Help</p>
          <h2 className="mt-2 font-serif text-5xl leading-tight text-gold-grad sm:text-6xl">Frequently Asked Questions</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/70">
            A few helpful details about our technical services and ongoing support.
          </p>
        </div>

        <div data-reveal className="overflow-hidden rounded-3xl border border-ink/10 bg-cream px-5 shadow-lg sm:px-8">
          {FAQS.map(({ question, answer }, index) => {
            const isOpen = openIndex === index
            const answerId = `faq-answer-${index}`

            return (
              <article key={question} className="border-b border-ink/10 last:border-b-0">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="group flex w-full items-center justify-between gap-5 py-5 text-left sm:py-6"
                  >
                    <span className="text-base font-medium leading-snug text-ink transition-colors duration-200 group-hover:text-cocoa sm:text-lg">
                      {question}
                    </span>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-bronze/30 text-bronze transition-colors duration-200 group-hover:border-bronze group-hover:bg-gold/10">
                      <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M8 3v10" className={`origin-center transition-transform duration-300 ease-in-out motion-reduce:transition-none ${isOpen ? 'rotate-90' : ''}`} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={answerId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden">
                    <p className={`max-w-2xl pb-5 pr-3 leading-relaxed text-ink/65 transition-opacity duration-200 sm:pb-6 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
                      {answer}
                    </p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
