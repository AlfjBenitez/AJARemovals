export interface ProcessStep {
  number: string
  title: string
  description: string
}

export const bookingSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Tell us about the property',
    description:
      'Choose your service and provide a few details.',
  },
  {
    number: '02',
    title: 'Receive your quote',
    description:
      'Get a clear, upfront price with no hidden fees.',
  },
  {
    number: '03',
    title: 'Confirm your booking',
    description:
      'Secure your date with a quick online payment.',
  },
  {
    number: '04',
    title: 'We take care of the rest',
    description:
      'Our professional team handles the cleaning.',
  },
]
