export type AddOnIcon =
  | 'oven'
  | 'windows'
  | 'fridge'
  | 'upholstery'
  | 'pet'
  | 'builders'

export interface AddOn {
  icon: AddOnIcon
  title: string
  description: string
}

export const addOns: AddOn[] = [
  {
    icon: 'oven',
    title: 'Oven Cleaning',
    description: 'Deep clean for a sparkling finish',
  },
  {
    icon: 'windows',
    title: 'Internal Windows',
    description: 'Streak-free results inside your home',
  },
  {
    icon: 'fridge',
    title: 'Fridge Cleaning',
    description: 'Fresh and hygienic',
  },
  {
    icon: 'upholstery',
    title: 'Upholstery Cleaning',
    description: 'Sofas, chairs and more',
  },
  {
    icon: 'pet',
    title: 'Pet Hair Removal',
    description: 'Remove stubborn pet hair and dander',
  },
  {
    icon: 'builders',
    title: 'After Builders Clean',
    description: 'Clear dust and debris',
  },
]
