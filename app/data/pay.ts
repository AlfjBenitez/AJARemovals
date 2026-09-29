export interface PayLine {
  label: string
  amount: number
}

export interface PayFaq {
  question: string
  answer: string
}

export const payBooking = {
  service: 'End of Tenancy Cleaning',
  property: '2 Bedroom Flat',
  when: '12 October 2026 · 10:00 AM',
  where: 'London, SW6 2AA',
  image: '/images/pay/pay-summary-end-of-tenancy-bedroom.png',
  imageAlt: 'Bedroom prepared for an end of tenancy clean',
  lines: [
    { label: 'Base cleaning', amount: 150 },
    { label: 'Oven cleaning (add-on)', amount: 25 },
  ] satisfies PayLine[],
  total: 175,
  deposit: 50,
  amountDue: 125,
}

export const payHeroPoints = [
  {
    icon: 'lock' as const,
    title: 'Secure payments',
    description: 'Powered by Stripe or Square',
  },
  {
    icon: 'card' as const,
    title: 'Card & wallet support',
    description: 'Visa, Mastercard, Amex, Apple Pay, Google Pay and more',
  },
  {
    icon: 'shield' as const,
    title: 'Your data is protected',
    description: 'We never store your full card details',
  },
]

export const payAssurances = [
  {
    title: 'SSL encrypted',
    description: 'Your payment is always secure.',
  },
  {
    title: 'Trusted providers',
    description: 'Payments processed by Stripe or Square.',
  },
  {
    title: 'Wide payment options',
    description: 'Cards, Apple Pay, Google Pay and more.',
  },
  {
    title: 'No hidden fees',
    description: 'You only pay the agreed amount.',
  },
]

export const payFaqs: PayFaq[] = [
  {
    question: 'What payment methods do you accept?',
    answer:
      'You can pay by card through Stripe or Square, including Visa, Mastercard and American Express. Apple Pay and Google Pay are available where your device supports them.',
  },
  {
    question: 'Is my payment information secure?',
    answer:
      'Yes. Card details are handled by Stripe or Square over an encrypted connection. AJA never stores your full card number or security code.',
  },
  {
    question: 'When will my booking be confirmed?',
    answer:
      'As soon as the payment succeeds you’ll see a confirmation on this page, and a receipt is emailed straight away with your booking details.',
  },
  {
    question: 'Can I pay a different amount?',
    answer:
      'Yes. If you have an invoice or need to pay a custom amount, use “Enter a custom amount” in the booking summary and we’ll take that figure instead.',
  },
  {
    question: 'Can I get a refund if I need to cancel?',
    answer:
      'Cancellation terms depend on how close the visit is. Contact us and we’ll explain what can be refunded for your booking.',
  },
  {
    question: 'What if my payment fails?',
    answer:
      'You can try the card again or switch between Stripe and Square. If it still doesn’t go through, call us and we’ll help you complete the booking.',
  },
  {
    question: 'Will I receive a receipt?',
    answer:
      'Yes. A receipt is emailed as soon as the payment is confirmed, including the service, date and amount paid.',
  },
  {
    question: 'Do you store my card details?',
    answer:
      'No. We never store your full card number, expiry date or security code. Payments are processed by Stripe or Square.',
  },
]

export const payImages = {
  hero: '/images/pay/pay-hero-counter-plants-and-towels.png',
  help: '/images/pay/pay-help-kitchen-with-plants.png',
}

export const payFooter = {
  email: 'info@ajaremovals.co.uk',
  phone: '+44 20 1234 5678',
  phoneHref: 'tel:+442012345678',
  address: 'London, United Kingdom',
  hours: 'Mon – Sat: 8:00 AM – 5:00 PM',
}
