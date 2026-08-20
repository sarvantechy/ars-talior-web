import { type SyntheticEvent, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight, BadgeCheck, CalendarDays, Camera, Check, ChevronDown, Clock3,
  Heart, MapPin, Menu, MessageCircle, Palette, Ruler, Scissors, ShieldCheck,
  Sparkles, Truck, X,
} from 'lucide-react'
import './site.css'
import { BRAND } from './config/brand'
import { trackEvent } from './analytics'

const SERVICES = [
  { name: 'Everyday Women', description: 'Blouses, kurtis, salwar sets, dresses and thoughtful alterations.', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&q=85' },
  { name: 'Modern Menswear', description: 'Shirts, trousers, kurtas, waistcoats and occasion-ready suits.', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85' },
  { name: 'Occasion Atelier', description: 'Bridal, family ensembles and custom pieces developed with a designer.', image: 'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&w=1200&q=85' },
  { name: 'Alter & Restore', description: 'Precision adjustments, repairs, restyling and heirloom finishing.', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=85' },
]

const PROCESS = [
  { icon: CalendarDays, title: 'Choose a visit', text: 'Select a service, date and time that fits your day.' },
  { icon: Ruler, title: 'We come to you', text: 'An ARS specialist measures, consults and collects your fabric.' },
  { icon: Scissors, title: 'Crafted with care', text: 'Your garment is cut, stitched and checked against your preferences.' },
  { icon: Truck, title: 'Delivered home', text: 'We bring the finished piece to your door and confirm the fit.' },
]

const TIMELINES = [
  { name: 'Essential', duration: '7-10 days', description: 'Reliable everyday stitching with doorstep service.', featured: false },
  { name: 'Priority', duration: '3-5 days', description: 'A faster turnaround for the date already in your diary.', featured: true },
  { name: 'Atelier', duration: 'By consultation', description: 'Dedicated design guidance for complex and occasion pieces.', featured: false },
]

const GARMENT_MENUS = [
  {
    title: 'Women',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85',
    items: [
      ['Saree blouse', 'From Rs. 699'], ['Kurti & tunic', 'From Rs. 749'],
      ['Salwar suit', 'From Rs. 949'], ['Dress & gown', 'By design'],
      ['Lehenga set', 'By design'], ['Saree finishing', 'From Rs. 99'],
    ],
  },
  {
    title: 'Men',
    image: 'https://images.unsplash.com/photo-1598808503746-f34c53b9323e?auto=format&fit=crop&w=900&q=85',
    items: [
      ['Formal shirt', 'From Rs. 899'], ['Trouser', 'From Rs. 1,099'],
      ['Kurta pajama', 'From Rs. 899'], ['Waistcoat', 'From Rs. 1,799'],
      ['Two-piece suit', 'By design'], ['Blazer', 'By design'],
    ],
  },
  {
    title: 'Kids & Family',
    image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=85',
    items: [
      ['Kids ethnic set', 'From Rs. 899'], ['Party dress', 'By design'],
      ['Sibling outfits', 'By design'], ['Parent-child duo', 'By design'],
      ['Wedding family set', 'Consultation'], ['School alterations', 'From Rs. 199'],
    ],
  },
]

const ASSURANCES = [
  { icon: Ruler, title: 'Measurement profile', text: 'We record approved measurements and fit preferences to make repeat orders easier.' },
  { icon: Palette, title: 'Design guidance', text: 'Get practical advice on neckline, lining, finish and reference-image feasibility.' },
  { icon: BadgeCheck, title: 'Quality review', text: 'Every garment is checked for measurements, seams, finishing and requested details.' },
  { icon: Heart, title: 'Fit support', text: 'If a delivered garment needs review, contact us and we will arrange the next step.' },
]

const LOOKBOOK = [
  { src: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=1000&q=85', label: 'Everyday elegance' },
  { src: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=1000&q=85', label: 'Modern tailoring' },
  { src: 'https://images.unsplash.com/photo-1610189012906-4c0aa9b9781e?auto=format&fit=crop&w=1000&q=85', label: 'Occasion craft' },
]

const FAQS = [
  ['Do I need to visit a tailoring shop?', 'No. We arrange measurement, fabric pickup and finished-garment delivery at your preferred address.'],
  ['Can I show a reference design?', 'Yes. Share a photo during booking or show it to our specialist. We will confirm feasibility, finish and pricing before work begins.'],
  ['How is the final price decided?', 'The estimate depends on garment type, design complexity, finishing and delivery timeline. You approve the final quote before stitching starts.'],
  ['What if the garment needs an adjustment?', 'Contact us after delivery and our team will arrange a fit review according to the alteration policy.'],
  ['Do you collect fabric from my home?', 'Yes. Fabric pickup can be completed during the measurement appointment once the design and required material are confirmed.'],
  ['Can I reschedule my appointment?', 'Yes. Message the team as early as possible and we will offer the next available time in your area.'],
  ['Do I need to pay while booking?', 'No payment is collected on this website. The team first confirms your request, design, quote and payment method over WhatsApp.'],
  ['Which areas do you currently serve?', `The launch plan covers ${BRAND.cities.join(', ')}. Select Other city while booking to register interest elsewhere.`],
]

type BookingForm = { service: string; timeline: string; name: string; phone: string; city: string; date: string; address: string; notes: string }
const EMPTY_BOOKING: BookingForm = { service: '', timeline: 'Essential', name: '', phone: '', city: '', date: '', address: '', notes: '' }

export default function MainSite() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingStep, setBookingStep] = useState(1)
  const [openFaq, setOpenFaq] = useState(0)
  const [form, setForm] = useState<BookingForm>(EMPTY_BOOKING)

  useEffect(() => {
    document.body.style.overflow = bookingOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [bookingOpen])

  const openBooking = (service = '', source = 'general') => {
    setForm((current) => ({ ...current, service: service || current.service }))
    setBookingStep(1)
    setBookingOpen(true)
    setMenuOpen(false)
    trackEvent('booking_opened', { source, service: service || 'not_selected' })
  }
  const updateForm = (field: keyof BookingForm, value: string) => setForm((current) => ({ ...current, [field]: value }))
  const selectTimeline = (timeline: string) => {
    setForm((current) => ({ ...current, timeline }))
    trackEvent('timeline_selected', { timeline })
    openBooking('', 'timeline')
  }
  const showBookingDetails = () => {
    trackEvent('booking_details_started', { service: form.service, timeline: form.timeline })
    setBookingStep(2)
  }
  const toggleFaq = (index: number) => {
    const expanded = openFaq !== index
    setOpenFaq(expanded ? index : -1)
    trackEvent('faq_toggled', { question_number: index + 1, expanded })
  }
  const submitBooking = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault()
    trackEvent('booking_whatsapp_submitted', { service: form.service, timeline: form.timeline })
    const message = [
      `Hello ${BRAND.name}, I would like to request a doorstep appointment.`, '',
      `Name: ${form.name}`, `Phone: ${form.phone}`, `Service: ${form.service}`,
      `Timeline: ${form.timeline}`, `City: ${form.city}`, `Preferred date: ${form.date}`,
      `Address / area: ${form.address}`, form.notes ? `Notes: ${form.notes}` : '',
    ].filter(Boolean).join('\n')
    window.open(`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
    setBookingOpen(false)
    setForm(EMPTY_BOOKING)
  }

  return <main className="ars-site">
    <header className="site-header">
      <a className="brand-mark" href="#home" aria-label={`${BRAND.name} home`}><img className="brand-logo" src="/ars-logo.svg" alt="" /><span><strong>{BRAND.name}</strong><small>Doorstep tailoring</small></span></a>
      <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
        <a href="#services" onClick={() => setMenuOpen(false)}>Services</a><a href="#process" onClick={() => setMenuOpen(false)}>How it works</a><a href="#timelines" onClick={() => setMenuOpen(false)}>Timelines</a><a href="#about" onClick={() => setMenuOpen(false)}>Our story</a><button type="button" className="nav-book" onClick={() => openBooking('', 'navigation')}>Book a visit</button>
      </nav>
      <button type="button" className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
    </header>

    <section className="hero-section" id="home">
      <img className="hero-image" src="https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=2200&q=90" alt="Premium garments arranged in a fashion studio" /><div className="hero-shade" />
      <motion.div className="hero-content" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <p className="eyebrow"><span /> Personal tailoring, without the commute</p><h1>Made for you.<br /><em>Measured at home.</em></h1><p className="hero-copy">{BRAND.description}</p>
        <div className="hero-actions"><button type="button" className="button button-gold" onClick={() => openBooking('', 'hero')}>Book a doorstep visit <ArrowRight /></button><a className="text-link" href="#process">See how it works <ChevronDown /></a></div>
      </motion.div>
      <div className="hero-proof"><span><MapPin /> Home visits in major cities</span><span><ShieldCheck /> Fit review included</span><span><Clock3 /> Appointments around your day</span></div>
    </section>

    <section className="intro-section section" id="about"><div className="section-kicker">The ARS difference</div><div className="intro-grid"><h2>Your city moves fast.<br /><em>Your tailor can come closer.</em></h2><div><p>Founded around {BRAND.founder}'s belief that good tailoring should feel personal, not inconvenient, {BRAND.name} brings the fitting room to your home.</p><p>We listen first, measure carefully and keep you informed from fabric pickup to final delivery.</p></div></div></section>

    <section className="services-section section" id="services">
      <div className="section-heading"><div><span className="section-kicker">What we make</span><h2>One wardrobe.<br />Many possibilities.</h2></div><p>Every request begins with a conversation. Choose a starting point and our specialist will help refine the details.</p></div>
      <div className="service-grid">{SERVICES.map((service, index) => <motion.article className="service-card" key={service.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}><img src={service.image} alt="" loading="lazy" /><div className="service-overlay"><span>0{index + 1}</span><h3>{service.name}</h3><p>{service.description}</p><button type="button" onClick={() => openBooking(service.name, 'service_card')}>Enquire <ArrowRight /></button></div></motion.article>)}</div>
    </section>

    <section className="catalog-section section">
      <div className="catalog-heading"><div><span className="section-kicker">Stitching menu</span><h2>Start with what<br /><em>you want made.</em></h2></div><div className="price-note"><strong>Indicative starting prices</strong><p>Final rates depend on pattern, fabric, lining, embellishment and timeline. We confirm your quote before stitching.</p></div></div>
      <div className="catalog-grid">{GARMENT_MENUS.map((menu, index) => <motion.article className="catalog-card" key={menu.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55, delay: index * 0.08 }}><div className="catalog-image"><img src={menu.image} alt={`${menu.title} custom tailoring`} loading="lazy" /><span>{menu.title}</span></div><div className="catalog-items">{menu.items.map(([item, price]) => <button type="button" key={item} onClick={() => openBooking(`${menu.title} - ${item}`, 'catalog_item')}><span>{item}</span><strong>{price}</strong></button>)}</div></motion.article>)}</div>
      <div className="catalog-foot"><p>Alterations, embroidery, restyling and designer consultation are also available after review.</p><button type="button" className="text-button" onClick={() => openBooking('Other tailoring request')}>Ask about another garment <ArrowRight /></button></div>
    </section>

    <section className="process-section section" id="process"><div className="process-intro"><span className="section-kicker">How it works</span><h2>From your door.<br /><em>Back to your door.</em></h2><p>A fitting experience designed around the one thing city life never gives back: your time.</p><button type="button" className="button button-outline" onClick={() => openBooking()}>Choose an appointment <ArrowRight /></button></div><div className="process-list">{PROCESS.map(({ icon: Icon, title, text }, index) => <article key={title}><span className="process-number">0{index + 1}</span><Icon /><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></section>

    <section className="assurance-section section"><div className="assurance-heading"><span className="section-kicker">What is included</span><h2>Care in every<br /><em>part of the service.</em></h2><p>Doorstep tailoring is more than collection and delivery. These are the details that keep the experience personal.</p></div><div className="assurance-grid">{ASSURANCES.map(({ icon: Icon, title, text }, index) => <motion.article key={title} initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}><span>0{index + 1}</span><Icon /><h3>{title}</h3><p>{text}</p></motion.article>)}</div></section>

    <section className="craft-section"><img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1800&q=90" alt="Textiles and garments arranged by colour" loading="lazy" /><div className="craft-copy"><Sparkles /><span className="section-kicker">Designed around you</span><h2>Bring the idea.<br />We'll shape the fit.</h2><p>Save the reference, choose the fabric and tell us where you plan to wear it. Our consultation turns inspiration into a practical, personal garment.</p><button type="button" className="text-button" onClick={() => openBooking('Custom design consultation')}>Request a design consultation <ArrowRight /></button></div></section>

    <section className="lookbook-section section"><div className="lookbook-heading"><span className="section-kicker">The inspiration edit</span><h2>Ideas for the<br /><em>next fitting.</em></h2><p>Use your own reference or begin with a silhouette you love. Our team adapts the details to your measurements, fabric and occasion.</p></div><div className="lookbook-grid">{LOOKBOOK.map((item, index) => <motion.figure key={item.label} initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay: index * 0.1 }}><img src={item.src} alt={item.label} loading="lazy" /><figcaption><span>0{index + 1}</span>{item.label}</figcaption></motion.figure>)}</div></section>

    <section className="timelines-section section" id="timelines"><div className="section-heading compact"><div><span className="section-kicker">Made to your calendar</span><h2>Choose your pace.</h2></div><p>Final timing is confirmed after we review the garment and design.</p></div><div className="timeline-grid">{TIMELINES.map((timeline) => <article className={timeline.featured ? 'timeline-card featured' : 'timeline-card'} key={timeline.name}>{timeline.featured && <span className="recommended">Most requested</span>}<Clock3 /><h3>{timeline.name}</h3><strong>{timeline.duration}</strong><p>{timeline.description}</p><button type="button" onClick={() => selectTimeline(timeline.name)}>Select <ArrowRight /></button></article>)}</div></section>

    <section className="testimonial-section section"><div className="quote-mark">&ldquo;</div><blockquote>The luxury isn't only in the garment. It's in being understood, measured well and never having to cross the city for a fitting.</blockquote><p>{BRAND.founder} <span>Founder, {BRAND.name}</span></p></section>

    <section className="coverage-section section"><div><span className="section-kicker">Doorstep coverage</span><h2>Made locally.<br /><em>Booked from home.</em></h2><p>Appointments are grouped by area so our specialists can arrive within the confirmed time window. New neighbourhoods are added as the service grows.</p><button type="button" className="button button-gold" onClick={() => openBooking()}>Check your area <MapPin /></button></div><div className="city-list">{BRAND.cities.map((city, index) => <motion.article key={city} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}><span>0{index + 1}</span><h3>{city}</h3><p>Selected neighbourhoods</p></motion.article>)}<article className="city-soon"><span>+</span><h3>Your city</h3><p>Register your interest</p></article></div></section>

    <section className="faq-section section" id="faq"><div><span className="section-kicker">Questions, answered</span><h2>Before we<br /><em>ring the bell.</em></h2></div><div className="faq-list">{FAQS.map(([question, answer], index) => <article className={openFaq === index ? 'faq-item open' : 'faq-item'} key={question}><button type="button" onClick={() => toggleFaq(index)} aria-expanded={openFaq === index}><span>0{index + 1}</span>{question}<ChevronDown /></button><div className="faq-answer"><p>{answer}</p></div></article>)}</div></section>

    <section className="closing-section"><div><span className="section-kicker">Your next fitting</span><h2>The tailor is<br /><em>on the way.</em></h2><p>{BRAND.tagline}</p><button type="button" className="button button-gold" onClick={() => openBooking()}>Book a doorstep visit <ArrowRight /></button></div></section>

    <footer><div className="footer-brand"><img className="footer-logo" src="/ars-logo.svg" alt={`${BRAND.initials} monogram`} /><div><strong>{BRAND.name}</strong><p>Founded by {BRAND.founder}</p></div></div><div><h3>Explore</h3><a href="#services">Services</a><a href="#process">How it works</a><a href="#timelines">Timelines</a><a href="#faq">FAQs</a></div><div><h3>Service cities</h3>{BRAND.cities.map((city) => <span key={city}>{city}</span>)}<span>More cities soon</span></div><div><h3>Contact</h3><a href={`tel:${BRAND.whatsappNumber}`} onClick={() => trackEvent('contact_clicked', { channel: 'phone' })}>{BRAND.phoneDisplay}</a><a href={`mailto:${BRAND.email}`} onClick={() => trackEvent('contact_clicked', { channel: 'email' })}>{BRAND.email}</a><a href={BRAND.instagramUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent('contact_clicked', { channel: 'instagram' })}><Camera /> Instagram</a></div><p className="copyright">Copyright {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p></footer>
    <button type="button" className="whatsapp-float" onClick={() => openBooking()} aria-label="Book on WhatsApp"><MessageCircle /></button>

    {bookingOpen && <div className="modal-backdrop"><motion.div className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
      <div className="modal-header"><div><span>Doorstep appointment</span><h2 id="booking-title">Let's plan your visit.</h2></div><button type="button" onClick={() => setBookingOpen(false)} aria-label="Close booking"><X /></button></div><div className="step-indicator"><span className="active">1. Service</span><i /><span className={bookingStep === 2 ? 'active' : ''}>2. Your details</span></div>
      <form onSubmit={submitBooking}>{bookingStep === 1 ? <div className="form-step"><fieldset><legend>What can we help with?</legend><div className="choice-grid">{[...SERVICES.map((service) => service.name), 'Custom design consultation'].map((service) => <label className={form.service === service ? 'choice selected' : 'choice'} key={service}><input type="radio" name="service" value={service} checked={form.service === service} onChange={(event) => updateForm('service', event.target.value)} /><span>{service}</span>{form.service === service && <Check />}</label>)}</div></fieldset><label>Preferred timeline<select value={form.timeline} onChange={(event) => updateForm('timeline', event.target.value)}>{TIMELINES.map((timeline) => <option key={timeline.name}>{timeline.name}</option>)}</select></label><button type="button" className="button button-gold full" disabled={!form.service} onClick={showBookingDetails}>Continue <ArrowRight /></button></div> : <div className="form-step details-grid">
        <label>Full name<input required value={form.name} onChange={(event) => updateForm('name', event.target.value)} placeholder="Your name" /></label><label>Mobile number<input required inputMode="tel" value={form.phone} onChange={(event) => updateForm('phone', event.target.value)} placeholder="10-digit number" /></label><label>City<select required value={form.city} onChange={(event) => updateForm('city', event.target.value)}><option value="">Select city</option>{BRAND.cities.map((city) => <option key={city}>{city}</option>)}<option>Other city</option></select></label><label>Preferred date<input required type="date" min={new Date().toISOString().split('T')[0]} value={form.date} onChange={(event) => updateForm('date', event.target.value)} /></label><label className="wide">Address or area<input required value={form.address} onChange={(event) => updateForm('address', event.target.value)} placeholder="Neighbourhood and landmark" /></label><label className="wide">Anything we should know?<textarea value={form.notes} onChange={(event) => updateForm('notes', event.target.value)} placeholder="Garment, occasion, preferred time or design notes" /></label><button type="button" className="back-button" onClick={() => setBookingStep(1)}>Back</button><button type="submit" className="button button-gold">Send on WhatsApp <MessageCircle /></button><p className="form-note wide"><ShieldCheck /> Your request opens securely in WhatsApp for confirmation. No payment is collected here.</p>
      </div>}</form>
    </motion.div></div>}
  </main>
}