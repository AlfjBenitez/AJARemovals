export const contactDetails = {
  phone: '+44 20 1234 5678',
  phoneHref: 'tel:+442012345678',
  email: 'info@ajaremovals.co.uk',
  whatsapp: '+44 7700 123456',
  whatsappHref: 'https://wa.me/447700123456',
  hours: 'Mon – Sat: 8:00 AM – 6:00 PM',
  sunday: 'Sunday: Closed',
  location: 'London, United Kingdom',
  locationNote: 'Service visits by appointment only.',
  emailNote: 'We usually reply within 24 hours.',
  whatsappNote: 'Quick questions and bookings.',
}

export const contactAreas = [
  'London',
  'Manchester',
  'Birmingham',
  'Leeds',
  'Bristol',
  'Edinburgh',
]

export const contactMoreAreas = [
  'Glasgow',
  'Liverpool',
  'Sheffield',
  'Cardiff',
  'Newcastle',
  'Nottingham',
]

export const contactReasons = [
  {
    title: 'New booking',
    description: 'Get a quote or book a cleaning service.',
    to: '/book',
    icon: 'calendar' as const,
  },
  {
    title: 'Payment support',
    description: 'Help with payments, invoices or receipts.',
    to: '/pay',
    icon: 'card' as const,
  },
  {
    title: 'Reschedule or cancel',
    description: 'Need to change your booking? Let us know.',
    to: '/contact?topic=reschedule#contact-form',
    icon: 'reschedule' as const,
  },
  {
    title: 'Feedback or complaint',
    description: 'We take all feedback seriously.',
    to: '/contact?topic=feedback#contact-form',
    icon: 'message' as const,
  },
]

export const contactFaqs = [
  {
    question: 'What are your opening hours?',
    answer:
      'The office is open Monday to Saturday, 8:00 AM to 6:00 PM. We are closed on Sunday. Cleaning visits can be arranged around those hours.',
  },
  {
    question: 'Do you cover my area?',
    answer:
      'We clean homes and businesses across the UK, including London and the surrounding areas. Enter your postcode on this page and we’ll confirm we cover you.',
  },
  {
    question: 'How can I get a quote?',
    answer:
      'Send this form, or book a clean online and tell us about the property. We’ll reply with a clear price and no hidden fees.',
  },
  {
    question: 'Can I book a recurring clean?',
    answer:
      'Yes. Regular domestic cleaning can be weekly, fortnightly or on another schedule that fits your home.',
  },
  {
    question: 'How do I make a payment?',
    answer:
      'Pay securely on the Pay page with Stripe or Square. You can also ask us for an invoice if you need to pay a different amount.',
  },
  {
    question: 'What is your cancellation policy?',
    answer:
      'Cancellation terms depend on how close the visit is. Contact us as soon as you can and we’ll explain what can be refunded.',
  },
  {
    question: 'What if I need to reschedule?',
    answer:
      'Use this form and choose a new date, or tell us the booking you need to move. We’ll confirm the next available time.',
  },
  {
    question: 'How do I make a complaint?',
    answer:
      'Email us or send the form with the details of your visit. We take every complaint seriously and will come back to you directly.',
  },
]

export const contactImages = {
  hero: '/images/contact/contact-hero-hallway-plants-poster.png',
  map: '/images/contact/contact-uk-coverage-map.svg',
  mapAlt: 'Map of the United Kingdom showing AJA cleaning coverage',
  cta: '/images/contact/contact-cta-living-room-sofa.png',
}

export const enquiryStarters: Record<string, string> = {
  reschedule: 'I need to reschedule or cancel a booking.',
  feedback: 'I would like to share feedback about a recent clean.',
}
