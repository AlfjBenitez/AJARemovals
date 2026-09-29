export type PolicyIcon =
  | 'terms'
  | 'booking'
  | 'refund'
  | 'payment'
  | 'privacy'
  | 'cookie'
  | 'complaints'

export interface PolicySection {
  title: string
  paragraphs: string[]
  company?: boolean
}

export interface PolicyDocument {
  slug: string
  label: string
  title: string
  eyebrow: string
  icon: PolicyIcon
  updated: string
  intro: string
  preview?: number
  summary?: string
  sections: PolicySection[]
}

export const companyDetails = {
  name: 'AJA Removals Ltd',
  registration: 'Registered in England and Wales No. 12345678',
  office: 'Registered office: 123 High Street, London, SW6 2AA',
  email: 'info@ajaremovals.co.uk',
  phone: '+44 20 1234 5678',
}

export const policies: PolicyDocument[] = [
  {
    slug: 'terms',
    label: 'Terms of Service',
    title: 'Terms of Service',
    eyebrow: 'Terms of service',
    icon: 'terms',
    updated: '1 October 2026',
    intro:
      'These Terms of Service apply to all bookings, services and use of the AJA Removals website. By booking a cleaning or property service with us, you agree to these terms.',
    preview: 4,
    sections: [
      {
        title: 'About AJA Removals',
        company: true,
        paragraphs: [
          'AJA Removals is a UK-based cleaning and property services company providing professional cleaning services for residential and commercial clients. Our registered company details are:',
        ],
      },
      {
        title: 'Our services',
        paragraphs: [
          'We provide a range of cleaning services including domestic cleaning, deep cleaning, end of tenancy cleaning, move-in/move-out cleaning, office and commercial cleaning, and specialist services such as carpet and upholstery cleaning. Full details of each service are available on our Services page.',
        ],
      },
      {
        title: 'Quotes and pricing',
        paragraphs: [
          'Prices are based on the information you provide during the booking process. Quotes are valid for the period stated and may change if the details provided are inaccurate or if additional work is requested. All prices are shown in GBP and include any applicable taxes unless stated otherwise.',
        ],
      },
      {
        title: 'Booking and contract',
        paragraphs: [
          'A booking becomes a confirmed contract when we send you a booking confirmation by email. The services will be carried out on the date and time agreed, subject to availability.',
        ],
      },
      {
        title: 'Changes and cancellations',
        paragraphs: [
          'You can ask us to move or cancel a visit by contacting us as soon as you can. What we can refund depends on how close the visit is. The Booking & Cancellation and Refund policies explain the notice we need.',
        ],
      },
      {
        title: 'Access and your responsibilities',
        paragraphs: [
          'Please make sure we can reach the property at the agreed time, and tell us about alarms, pets, parking and anything fragile. If we cannot get in, or the property is not as described, we may need to rearrange the visit or adjust the price.',
        ],
      },
      {
        title: 'Liability',
        paragraphs: [
          'We carry out each clean with reasonable care. If something is not right, tell us promptly and we will look into it. We are not responsible for existing damage, wear, or items we were not asked to clean. Nothing in these terms limits liability that cannot legally be limited.',
        ],
      },
      {
        title: 'Changes to these terms',
        paragraphs: [
          'We may update these terms from time to time. The date at the top of this page shows when they were last changed. The terms that apply to your booking are the ones in force when that booking was confirmed.',
        ],
      },
    ],
  },
  {
    slug: 'booking',
    label: 'Booking & Cancellation',
    title: 'Booking & Cancellation',
    eyebrow: 'Booking & cancellation',
    icon: 'booking',
    updated: '1 October 2026',
    summary: 'Information about booking, rescheduling and cancellation terms.',
    intro:
      'This policy explains how to book, move or cancel a clean, and the notice we need so we can plan the team’s diary fairly.',
    sections: [
      {
        title: 'Making a booking',
        paragraphs: [
          'You can book online or ask us for a quote. A booking is confirmed when we email you the date, time, address and price. Please check those details and tell us straight away if anything is wrong.',
        ],
      },
      {
        title: 'Rescheduling',
        paragraphs: [
          'Contact us if you need a different day or time. We will offer the next suitable slot. Giving us as much notice as you can makes it easier to keep your preferred cleaner and time.',
        ],
      },
      {
        title: 'Cancelling',
        paragraphs: [
          'If you cancel more than 48 hours before the visit, we will not charge a cancellation fee. Inside 48 hours we may charge a reasonable fee to cover the time we held for you. Same-day cancellations, or when we cannot get into the property, may be charged in full.',
        ],
      },
      {
        title: 'If we need to cancel',
        paragraphs: [
          'If we cannot attend, we will tell you as soon as we can and offer another time. You will not be charged for a visit we cancel.',
        ],
      },
    ],
  },
  {
    slug: 'refunds',
    label: 'Refund Policy',
    title: 'Refund Policy',
    eyebrow: 'Refund policy',
    icon: 'refund',
    updated: '1 October 2026',
    summary: 'Details on refunds, cancelled bookings and service issues.',
    intro:
      'If a clean is cancelled, incomplete, or not what you expected, this policy explains when we refund and how to ask.',
    sections: [
      {
        title: 'When you can ask for a refund',
        paragraphs: [
          'You can ask for a refund if we miss the visit, leave agreed work undone, or you cancel with enough notice under the Booking & Cancellation policy. Tell us within 48 hours of the visit so we can look into it while the details are clear.',
        ],
      },
      {
        title: 'How refunds are paid',
        paragraphs: [
          'Approved refunds go back to the original payment method. Card refunds are sent through Stripe or Square and can take a few working days to appear, depending on your bank.',
        ],
      },
      {
        title: 'Deposits',
        paragraphs: [
          'A deposit holds your booking. If you cancel within the notice period, the deposit is refunded. If you cancel too late, or we attend and cannot get in, the deposit may be kept to cover the reserved time.',
        ],
      },
      {
        title: 'Service issues',
        paragraphs: [
          'If something was missed, contact us and we will arrange a return visit or a partial refund. We would rather put the clean right than leave you unhappy.',
        ],
      },
    ],
  },
  {
    slug: 'payment',
    label: 'Payment Policy',
    title: 'Payment Policy',
    eyebrow: 'Payment policy',
    icon: 'payment',
    updated: '1 October 2026',
    summary: 'Accepted payment methods, deposits, security and refunds.',
    intro:
      'Payments are taken securely through Stripe or Square. We never store your full card number, expiry date or security code.',
    sections: [
      {
        title: 'How you can pay',
        paragraphs: [
          'You can pay by card, Apple Pay or Google Pay through Stripe or Square. If you have an invoice, you can also pay the amount shown on that invoice from the Pay page.',
        ],
      },
      {
        title: 'When payment is taken',
        paragraphs: [
          'A deposit may be taken to confirm the booking. The balance is due before or on the day of the clean, as shown in your quote. Nothing is charged beyond the price you accepted.',
        ],
      },
      {
        title: 'Security',
        paragraphs: [
          'Card details are encrypted and processed by Stripe or Square. AJA Removals does not keep your full card details on our systems.',
        ],
      },
      {
        title: 'Failed payments',
        paragraphs: [
          'If a payment does not go through, you can try again or use the other provider. The booking is not confirmed until payment succeeds, unless we have agreed an invoice with you.',
        ],
      },
    ],
  },
  {
    slug: 'privacy',
    label: 'Privacy Policy',
    title: 'Privacy Policy',
    eyebrow: 'Privacy policy',
    icon: 'privacy',
    updated: '1 October 2026',
    summary: 'How we collect, use and protect your personal data.',
    intro:
      'We only collect the details we need to quote, book and carry out your clean, and to reply when you contact us.',
    sections: [
      {
        title: 'What we collect',
        paragraphs: [
          'This usually includes your name, email, phone number, address, postcode and the details of the property and service you ask for. Payment card data is handled by Stripe or Square, not stored by us.',
        ],
      },
      {
        title: 'How we use it',
        paragraphs: [
          'We use your details to prepare quotes, confirm bookings, send receipts, and contact you about the visit. We do not sell your information. We only share it with people who need it to deliver the service, such as your cleaner and our payment providers.',
        ],
      },
      {
        title: 'How long we keep it',
        paragraphs: [
          'We keep booking records for as long as we need them for the service, receipts and any legal or tax duties. You can ask us what we hold and request a correction or deletion where the law allows.',
        ],
      },
      {
        title: 'Your choices',
        paragraphs: [
          'You can opt out of marketing at any time. Messages about a booking you have made, such as a confirmation or a change to the visit, are part of that service and are not marketing.',
        ],
      },
    ],
  },
  {
    slug: 'cookies',
    label: 'Cookie Policy',
    title: 'Cookie Policy',
    eyebrow: 'Cookie policy',
    icon: 'cookie',
    updated: '1 October 2026',
    summary: 'How we use cookies and your privacy choices.',
    intro:
      'Cookies are small files stored on your device. We use them to make the site work and to understand which pages are useful.',
    sections: [
      {
        title: 'Cookies we use',
        paragraphs: [
          'Essential cookies remember things like your place in a booking. They are needed for the site to function. If we add analytics cookies later, we will ask before they are set and describe them here.',
        ],
      },
      {
        title: 'Your choices',
        paragraphs: [
          'You can block or delete cookies in your browser settings. Blocking essential cookies may stop booking or payment pages from working properly.',
        ],
      },
      {
        title: 'Third parties',
        paragraphs: [
          'Stripe and Square may set their own cookies when you pay. Their notices explain how those cookies are used.',
        ],
      },
    ],
  },
  {
    slug: 'complaints',
    label: 'Complaints Policy',
    title: 'Complaints Policy',
    eyebrow: 'Complaints policy',
    icon: 'complaints',
    updated: '1 October 2026',
    summary: 'How to make a complaint and what to expect from us.',
    intro:
      'If a visit was not right, we want to hear about it. Tell us what happened and we will look into it properly.',
    sections: [
      {
        title: 'How to complain',
        paragraphs: [
          'Email info@ajaremovals.co.uk or use the contact form and choose feedback or a complaint. Include the booking date, address and what you would like us to do.',
        ],
      },
      {
        title: 'What happens next',
        paragraphs: [
          'We aim to acknowledge your complaint within two working days and reply with an outcome within seven working days. If we need longer, we will tell you why.',
        ],
      },
      {
        title: 'Putting it right',
        paragraphs: [
          'Depending on what happened, we may offer a return visit, a partial refund, or another fair outcome. We will explain the decision in writing.',
        ],
      },
    ],
  },
]

export const policyImages = {
  hero: '/images/policies/policies-hero-counter-towels-spray.png',
  explore: '/images/policies/policies-explore-living-room.png',
}
