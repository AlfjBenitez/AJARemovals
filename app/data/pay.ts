export interface PayFaq {
  question: string
  answer: string
}

export const payHeroPoints = [
  {
    icon: 'lock' as const,
    title: 'Secure payments',
    description: 'Powered by Stripe',
  },
  {
    icon: 'card' as const,
    title: 'Card & Bacs support',
    description: 'Pay by card or UK Bacs Direct Debit through Stripe',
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
    title: 'Trusted provider',
    description: 'Payments processed securely by Stripe.',
  },
  {
    title: 'Flexible payment options',
    description: 'Cards and UK Bacs Direct Debit.',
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
      'Pay by card or UK Bacs Direct Debit through Stripe Checkout. Card wallets may also appear when supported by your device.',
  },
  {
    question: 'Is my payment information secure?',
    answer:
      'Yes. Payment details are entered on Stripe’s hosted checkout page over an encrypted connection. AJA never stores your card or bank details.',
  },
  {
    question: 'When will my booking be confirmed?',
    answer:
      'Card payments are confirmed by Stripe promptly. Bacs Direct Debit can take several business days to clear; our team reconciles the payment against your invoice before confirming the booking.',
  },
  {
    question: 'Can I pay a different amount?',
    answer:
      'Enter the amount and reference from your invoice or agreed quote. If you are unsure what to pay, contact us first.',
  },
  {
    question: 'Can I get a refund if I need to cancel?',
    answer:
      'Cancellation terms depend on how close the visit is. Contact us and we’ll explain what can be refunded for your booking.',
  },
  {
    question: 'What if my payment fails?',
    answer:
      'If the payment status is unclear, check it again on the confirmation page or contact us before paying again. Bacs Direct Debit may take several business days to clear.',
  },
  {
    question: 'Will I receive a receipt?',
    answer:
      'Your confirmation page shows the verified amount and reference. Stripe email receipts are available when enabled by the business.',
  },
  {
    question: 'Do you store my card details?',
    answer:
      'No. Stripe securely processes card and bank details; AJA does not store them.',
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
