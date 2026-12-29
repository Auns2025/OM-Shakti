import { useState } from 'react'
import medal from '../assets/medal.png'
import { CONTACT, EXTRA_SERVICES, NAV, SERVICES } from '../config.js'

const field = 'w-full rounded-2xl bg-white border border-ink/10 px-5 py-3.5 outline-none focus:border-bronze focus:ring-4 focus:ring-gold/25'

export default function Contact() {
  const [note, setNote] = useState('')

  const send = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    const msg = `Name: ${f.name}\nPhone: ${f.phone}\nService: ${f.service}\n\n${f.message}`
    if (CONTACT.whatsapp) window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
    else if (CONTACT.email) window.location.href = `mailto:${CONTACT.email}?subject=Service enquiry&body=${encodeURIComponent(msg)}`
    else setNote('Enquiry not sent: add a WhatsApp number or email in src/config.js.')
  }

  return (
    <section id="contact" className="pt-20 lg:pt-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-10 grid lg:grid-cols-2 gap-12">
        <div data-reveal>
          <p className="font-script text-6xl leading-[0.6]">Let's</p>
          <h2 className="font-serif text-6xl sm:text-7xl text-gold-grad">Talk</h2>
          <p className="mt-5 text-lg text-ink/70 max-w-md">Tell us about your space and the work you need. Construction, installation or maintenance.</p>
          <dl className="mt-8 space-y-4">
            <div>
              <dt className="text-xs uppercase tracking-[0.25em] text-bronze">Phone</dt>
              <dd className="text-xl"><a href={`tel:${CONTACT.phone}`} className="hover:text-bronze">{CONTACT.phone}</a></dd>
            </div>
            {[...(CONTACT.email ? [['Email', CONTACT.email]] : []), ['Location', CONTACT.address]].map(([k, v]) => (
              <div key={k}><dt className="text-xs uppercase tracking-[0.25em] text-bronze">{k}</dt><dd className="text-xl">{v}</dd></div>
            ))}
          </dl>
        </div>
        <form data-reveal onSubmit={send} className="space-y-3">
          <input className={field} name="name" placeholder="Your name" aria-label="Your name" required />
          <input className={field} name="phone" type="tel" placeholder="Phone number" aria-label="Phone number" required />
          <select className={field} name="service" aria-label="Service">
            {[...SERVICES, ...EXTRA_SERVICES].map(([s]) => <option key={s}>{s}</option>)}
          </select>
          <textarea className={field} name="message" rows="4" placeholder="Project details" aria-label="Project details" />
          <button className="w-full rounded-full bg-ink text-white py-4 font-medium hover:bg-cocoa transition-colors">Send Enquiry</button>
          <p className="text-sm text-cocoa" role="status">{note}</p>
        </form>
      </div>
      <footer className="mt-20 bg-ink text-white px-5 py-12 text-center">
        <img src={medal} alt="" className="w-24 mx-auto" />
        <p className="mt-4 font-serif text-2xl">OM SHAKTI <span className="text-gold">أوم شاكتي</span></p>
        <p className="text-white/50 text-sm">Technical Services LLC · AC · HVAC · MEP · Kitchen Equipment</p>
        <a href={`tel:${CONTACT.phone}`} className="mt-3 inline-block text-gold hover:text-white">{CONTACT.phone}</a>
        <nav className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/70">
          {NAV.map(([l, id]) => <a key={id} href={`#${id}`} className="hover:text-gold">{l}</a>)}
        </nav>
        <p className="mt-6 text-xs text-white/40">© {new Date().getFullYear()} OM Shakti Technical Services LLC</p>
      </footer>
    </section>
  )
}
