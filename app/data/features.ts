export type FeatureIcon =
  | 'price'
  | 'standards'
  | 'calendar'
  | 'security'

export interface Feature {
  icon: FeatureIcon
  title: string
  description: string
}

export const whyChooseFeatures: Feature[] = [
  {
    icon: 'price',
    title: 'Clear pricing',
    description:
      'Know what you’re paying before work begins.',
  },
  {
    icon: 'standards',
    title: 'Professional standards',
    description:
      'A consistent process for every property.',
  },
  {
    icon: 'calendar',
    title: 'Flexible booking',
    description:
      'Choose a date that works around you.',
  },
  {
    icon: 'security',
    title: 'Secure payments',
    description:
      'Pay online through Stripe or Square.',
  },
]
