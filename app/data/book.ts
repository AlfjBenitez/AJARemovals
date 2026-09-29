export interface BookStep {
  number: string
  title: string
  description: string
}

export interface BookPoint {
  icon: 'calendar' | 'card' | 'shield' | 'tag' | 'people'
  title: string
  description: string
}

export const bookSteps: BookStep[] = [
  {
    number: '1',
    title: 'Service',
    description: 'What do you need?',
  },
  {
    number: '2',
    title: 'Property',
    description: 'Tell us about the property',
  },
  {
    number: '3',
    title: 'Date & address',
    description: 'When and where?',
  },
  {
    number: '4',
    title: 'Your details',
    description: 'Contact information',
  },
  {
    number: '5',
    title: 'Review',
    description: 'Confirm and book',
  },
]

export const bookHeroPoints: BookPoint[] = [
  {
    icon: 'calendar',
    title: 'Flexible dates',
    description: 'Choose a time that works for you',
  },
  {
    icon: 'card',
    title: 'Secure booking',
    description: 'Pay safely via Stripe or Square',
  },
  {
    icon: 'shield',
    title: 'Trusted service',
    description: 'Professional, insured and reliable',
  },
]

export const bookReasons: BookPoint[] = [
  {
    icon: 'tag',
    title: 'Clear, upfront pricing',
    description: 'No hidden fees.',
  },
  {
    icon: 'card',
    title: 'Secure payments',
    description: 'Pay via Stripe or Square.',
  },
  {
    icon: 'calendar',
    title: 'Flexible scheduling',
    description: 'Choose a date that suits you.',
  },
  {
    icon: 'shield',
    title: 'Fully insured',
    description: 'For your peace of mind.',
  },
  {
    icon: 'people',
    title: 'Professional team',
    description: 'Trusted and experienced.',
  },
]

export const bookServiceBlurbs: Record<string, string> = {
  'domestic-cleaning':
    'Keep your home fresh, clean and comfortable.',
  'deep-cleaning':
    'A thorough clean for a healthier, fresher home.',
  'end-of-tenancy':
    'Move out stress-free with a professional clean.',
  'move-in-move-out':
    'A fresh start in your new home.',
  'commercial-cleaning':
    'Clean, productive workspaces for businesses.',
  'carpet-upholstery':
    'Revive your carpets, rugs and furnishings.',
}

export const bookServiceImages: Record<string, { src: string, alt: string }> = {
  'domestic-cleaning': {
    src: '/images/book/book-service-regular-domestic-living-room.png',
    alt: 'Bright living room prepared for regular domestic cleaning',
  },
  'deep-cleaning': {
    src: '/images/book/book-service-deep-cleaning-kitchen.png',
    alt: 'Modern kitchen ready for a professional deep clean',
  },
  'end-of-tenancy': {
    src: '/images/book/book-service-end-of-tenancy-bedroom.png',
    alt: 'Bedroom prepared for an end of tenancy clean',
  },
  'move-in-move-out': {
    src: '/images/book/book-service-move-in-packed-boxes.png',
    alt: 'Packed boxes in a home before a move-in clean',
  },
  'commercial-cleaning': {
    src: '/images/book/book-service-office-meeting-room.png',
    alt: 'Office meeting room prepared for commercial cleaning',
  },
  'carpet-upholstery': {
    src: '/images/book/book-service-carpet-steam-clean.png',
    alt: 'Carpet being professionally steam cleaned',
  },
}

export const bookFaqQuestions = [
  'How long does a clean take?',
  'Do I need to be home during the clean?',
  'What areas do you cover?',
  'Can I book a recurring clean?',
]

export interface BookChoice {
  value: string
  title: string
  description: string
}

export const propertyTypes: BookChoice[] = [
  {
    value: 'house',
    title: 'House',
    description: 'Detached, semi or terraced',
  },
  {
    value: 'flat',
    title: 'Flat',
    description: 'Apartment or maisonette',
  },
  {
    value: 'office',
    title: 'Office',
    description: 'Workplace or commercial space',
  },
]

export const bedroomChoices = ['Studio', '1', '2', '3', '4', '5+']

export const roomChoices = ['1', '2', '3', '4', '5', '6+']

export const bathroomChoices = ['1', '2', '3', '4+']

export const conditionChoices: BookChoice[] = [
  {
    value: 'light',
    title: 'Light',
    description: 'Recently cleaned, just a tidy',
  },
  {
    value: 'standard',
    title: 'Standard',
    description: 'A regular clean is due',
  },
  {
    value: 'heavy',
    title: 'Heavy',
    description: 'Built-up dirt or a full refresh',
  },
]

export const timeWindows: BookChoice[] = [
  {
    value: 'morning',
    title: 'Morning',
    description: '8am – 12pm',
  },
  {
    value: 'afternoon',
    title: 'Afternoon',
    description: '12pm – 4pm',
  },
  {
    value: 'evening',
    title: 'Evening',
    description: '4pm – 8pm',
  },
]

export const propertyTypeLabels: Record<string, string> = {
  house: 'House',
  flat: 'Flat',
  office: 'Office',
}

export const conditionLabels: Record<string, string> = {
  light: 'Light condition',
  standard: 'Standard condition',
  heavy: 'Heavy condition',
}

export const timeLabels: Record<string, string> = {
  morning: 'Morning, 8am – 12pm',
  afternoon: 'Afternoon, 12pm – 4pm',
  evening: 'Evening, 4pm – 8pm',
}

export const bookImages = {
  hero: '/images/book/book-hero-living-room-with-cleaner.png',
  help: '/images/book/book-help-bathroom-sink.png',
  helpAlt: 'Clean bathroom sink and towels',
  cta: '/images/book/book-cta-plants-living-room.png',
}
