export type TrustIcon =
  | 'shield'
  | 'payment'
  | 'calendar'
  | 'team'
  | 'leaf'
  | 'badge'

export interface TrustItem {
  icon: TrustIcon
  title: string
  description: string
}

export const heroTrustItems: TrustItem[] = [
  {
    icon: 'shield',
    title: 'Fully insured',
    description: 'for your peace of mind',
  },
  {
    icon: 'payment',
    title: 'Secure payments',
    description: 'via Stripe or Square',
  },
  {
    icon: 'calendar',
    title: 'Flexible scheduling',
    description: 'to suit your needs',
  },
]

export const servicesHeroTrustItems: TrustItem[] = [
  {
    icon: 'shield',
    title: 'Fully insured',
    description: 'for your peace of mind',
  },
  {
    icon: 'calendar',
    title: 'Flexible scheduling',
    description: 'around your needs',
  },
  {
    icon: 'leaf',
    title: 'Eco-friendly products',
    description: 'safe for your home',
  },
  {
    icon: 'badge',
    title: 'Trusted professionals',
    description: 'vetted and experienced',
  },
]
