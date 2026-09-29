export type ServiceIcon =
  | 'home'
  | 'sparkles'
  | 'key'
  | 'truck'
  | 'building'
  | 'sofa'

export interface Service {
  slug: string
  title: string
  shortDescription: string
  description: string
  includes: string[]
  icon: ServiceIcon
  image: string
  detailImage: string
  detailImageAlt: string
}

export const services: Service[] = [
  {
    slug: 'domestic-cleaning',
    title: 'Regular Domestic Cleaning',
    shortDescription:
      'Keep your home fresh, clean and comfortable.',
    description:
      'Keep your home fresh, clean and comfortable with flexible recurring or one-off cleans.',
    includes: [
      'Dusting and surface cleaning',
      'Kitchen and bathroom cleaning',
      'Vacuuming and mopping',
      'Tailored to your home and routine',
    ],
    icon: 'home',

    // Actual living-room image
    image: '/images/services/carpet-upholstery.png',

    detailImage:
      '/images/services/regular-domestic-cleaning-living-room.png',
    detailImageAlt:
      'Bright living room prepared for regular domestic cleaning',
  },

  {
    slug: 'deep-cleaning',
    title: 'Deep Cleaning',
    shortDescription:
      'A thorough clean for a healthier home.',
    description:
      'A thorough clean for a healthier, fresher home. Ideal for seasonal cleans or a full refresh.',
    includes: [
      'Detailed kitchen and bathroom cleaning',
      'Skirting boards, doors and fixtures',
      'Internal windows (optional)',
      'Removes built-up dirt and grime',
    ],
    icon: 'sparkles',
    image: '/images/services/deep-cleaning.png',
    detailImage:
      '/images/services/deep-cleaning-kitchen.png',
    detailImageAlt:
      'Modern white kitchen after a professional deep clean',
  },

  {
    slug: 'end-of-tenancy',
    title: 'End of Tenancy Cleaning',
    shortDescription:
      'Move out stress-free with a professional clean.',
    description:
      'Move out stress-free with a professional clean that meets landlord and letting agent standards.',
    includes: [
      'Full property deep clean',
      'Kitchen, bathrooms and all rooms',
      'Oven and appliance cleaning (optional)',
      'Detailed checklist available',
    ],
    icon: 'key',
    image: '/images/services/end-of-tenancy.png',
    detailImage:
      '/images/services/end-of-tenancy-bedroom.png',
    detailImageAlt:
      'Neatly dressed bedroom ready for an end of tenancy clean',
  },

  {
    slug: 'move-in-move-out',
    title: 'Move-In / Move-Out Cleaning',
    shortDescription:
      'A fresh start in your new home.',
    description:
      'A fresh start in your new home. Leave the cleaning to us so you can focus on the move.',
    includes: [
      'Full property clean',
      'Kitchen and bathroom sanitisation',
      'Appliance and cupboard cleaning',
      'Optional removals support',
    ],
    icon: 'truck',
    image: '/images/services/move-in-move-out.png',
    detailImage:
      '/images/services/move-in-move-out-packed-boxes.png',
    detailImageAlt:
      'Packed moving boxes in a bright home before a move-in clean',
  },

  {
    slug: 'commercial-cleaning',
    title: 'Office & Commercial Cleaning',
    shortDescription:
      'Clean, productive workspaces.',
    description:
      'Clean, productive workspaces for businesses of all sizes.',
    includes: [
      'Daily, weekly or one-off cleans',
      'Offices, retail, clinics and more',
      'Custom cleaning plans',
      'Out of hours available',
    ],
    icon: 'building',
    image: '/images/services/commercial-cleaning.png',
    detailImage:
      '/images/services/office-commercial-meeting-room.png',
    detailImageAlt:
      'Modern office meeting room prepared for commercial cleaning',
  },

  {
    slug: 'carpet-upholstery',
    title: 'Carpet & Upholstery Cleaning',
    shortDescription:
      'Revive your carpets and furnishings.',
    description:
      'Revive your carpets, rugs and upholstery with professional cleaning.',
    includes: [
      'Deep extraction cleaning',
      'Removes stains and odours',
      'Suitable for carpets, sofas and rugs',
      'Helps extend the life of your furnishings',
    ],
    icon: 'sofa',

    // Actual carpet-cleaning image
    image: '/images/services/domestic-cleaning.png',

    detailImage:
      '/images/services/carpet-upholstery-steam-clean.png',
    detailImageAlt:
      'Carpet being professionally steam cleaned in a living room',
  },
]
