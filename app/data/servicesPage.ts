export type BenefitIcon =
  | 'shield'
  | 'leaf'
  | 'insured'
  | 'team'

export interface ServiceBenefit {
  icon: BenefitIcon
  title: string
  description: string
}

export interface ServiceStat {
  value: string
  label: string
}

export const serviceBenefits: ServiceBenefit[] = [
  {
    icon: 'shield',
    title: 'Reliable & consistent',
    description: 'A trusted team you can count on.',
  },
  {
    icon: 'leaf',
    title: 'Eco-friendly products',
    description:
      'Safe for your home and the environment.',
  },
  {
    icon: 'insured',
    title: 'Insured for protection',
    description: 'Your property is in safe hands.',
  },
  {
    icon: 'team',
    title: 'Friendly professionals',
    description:
      'Experienced, polite and respectful.',
  },
]

export const serviceStats: ServiceStat[] = [
  {
    value: '500+',
    label: 'Happy customers',
  },
  {
    value: '98%',
    label: 'Positive reviews',
  },
  {
    value: '5★',
    label: 'Average rating',
  },
]

export const servicesQuoteImage = {
  src: '/images/services/services-quote-banner-fresh-kitchen.png',
  alt: 'Bright white kitchen after a professional clean',
}
