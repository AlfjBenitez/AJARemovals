export type AboutIcon =
  | 'shield'
  | 'sparkles'
  | 'people'
  | 'payment'
  | 'home'
  | 'leaf'
  | 'heart'
  | 'relationships'
  | 'quality'
  | 'care'
  | 'integrity'
  | 'sustainability'
  | 'vetted'
  | 'trained'
  | 'insured'
  | 'equipment'

export interface AboutPoint {
  icon: AboutIcon
  title: string
  description: string
}

export interface AboutStat {
  value: string
  label: string
  textual?: boolean
}

export const aboutHeroPoints: AboutPoint[] = [
  {
    icon: 'shield',
    title: 'Professional & reliable',
    description: '',
  },
  {
    icon: 'sparkles',
    title: 'High standards every time',
    description: '',
  },
  {
    icon: 'people',
    title: 'People-focused service',
    description: '',
  },
  {
    icon: 'payment',
    title: 'Secure payments',
    description: '',
  },
]

export const aboutStats: AboutStat[] = [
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
  {
    value: 'Across the UK',
    label: 'Homes, rentals & businesses',
    textual: true,
  },
]

export const aboutDrives: AboutPoint[] = [
  {
    icon: 'home',
    title: 'Cleaner homes',
    description: 'Healthier lives',
  },
  {
    icon: 'leaf',
    title: 'More sustainable',
    description: 'communities',
  },
  {
    icon: 'heart',
    title: 'A service people',
    description: 'can rely on',
  },
  {
    icon: 'relationships',
    title: 'Long-term',
    description: 'customer relationships',
  },
]

export const aboutValues: AboutPoint[] = [
  {
    icon: 'quality',
    title: 'Quality',
    description: 'Consistent, high standards on every job.',
  },
  {
    icon: 'care',
    title: 'Care',
    description: 'We treat every property with respect.',
  },
  {
    icon: 'integrity',
    title: 'Integrity',
    description: 'Honest pricing and clear communication.',
  },
  {
    icon: 'sustainability',
    title: 'Sustainability',
    description: 'Eco-friendly products where possible.',
  },
]

export const aboutTeamPoints: AboutPoint[] = [
  {
    icon: 'vetted',
    title: 'Vetted & experienced team',
    description: '',
  },
  {
    icon: 'trained',
    title: 'Trained in our cleaning standards',
    description: '',
  },
  {
    icon: 'insured',
    title: 'Fully insured for your peace of mind',
    description: '',
  },
  {
    icon: 'equipment',
    title: 'Safe, professional equipment & products',
    description: '',
  },
]

export const popularAreas = [
  'London',
  'Manchester',
  'Birmingham',
  'Leeds',
  'Bristol',
  'Edinburgh',
]

export const moreAreas = [
  'Glasgow',
  'Liverpool',
  'Sheffield',
  'Cardiff',
  'Newcastle',
  'Nottingham',
]

export const aboutImages = {
  hero: '/images/about/about-hero-cleaner-kitchen-counter.png',
  heroAlt: 'AJA cleaner in a green uniform wiping a kitchen counter',
  story: '/images/about/about-story-bright-living-room.png',
  storyAlt: 'Bright living room with a sofa, plants and a wooden coffee table',
  team: '/images/about/about-team-cleaner-by-window.png',
  teamAlt: 'AJA cleaner in a green uniform working beside a bright window',
  cta: '/images/about/about-cta-fresh-living-room.png',
  map: '/images/about/uk-coverage-map.svg',
  mapAlt: 'Map of the United Kingdom showing AJA cleaning coverage',
}
