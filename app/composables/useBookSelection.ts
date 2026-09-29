import { services } from '~/data/services'
import {
  conditionLabels,
  propertyTypeLabels,
  timeLabels,
} from '~/data/book'

export interface BookProperty {
  type: string
  bedrooms: string
  bathrooms: string
  condition: string
}

export interface BookSchedule {
  date: string
  time: string
  address: string
  city: string
  postcode: string
}

export interface BookContact {
  name: string
  email: string
  phone: string
  notes: string
}

const emptyProperty = (): BookProperty => ({
  type: '',
  bedrooms: '',
  bathrooms: '',
  condition: '',
})

const emptySchedule = (): BookSchedule => ({
  date: '',
  time: '',
  address: '',
  city: '',
  postcode: '',
})

const emptyContact = (): BookContact => ({
  name: '',
  email: '',
  phone: '',
  notes: '',
})

const continueLabels = [
  '',
  'Continue to property details',
  'Continue to date and address',
  'Continue to your details',
  'Continue to review',
  'Confirm and book',
]

function isUkPostcode(value: string) {
  const compact = value.trim().toUpperCase().replace(/\s+/g, '')

  return /^[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2}$/.test(compact)
}

function formatPostcode(value: string) {
  const compact = value.trim().toUpperCase().replace(/\s+/g, '')

  return `${compact.slice(0, -3)} ${compact.slice(-3)}`
}

function todayIso() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')

  return `${now.getFullYear()}-${month}-${day}`
}

export function useBookSelection() {
  const currentStep = useState('book-current-step', () => 1)
  const maxReached = useState('book-max-step', () => 1)
  const submitted = useState('book-submitted', () => false)
  const stepError = useState('book-step-error', () => '')

  const selectedSlug = useState<string | null>(
    'book-selected-service',
    () => null,
  )

  const selectedAddOns = useState<string[]>(
    'book-selected-addons',
    () => [],
  )

  const property = useState<BookProperty>(
    'book-property',
    emptyProperty,
  )

  const schedule = useState<BookSchedule>(
    'book-schedule',
    emptySchedule,
  )

  const contact = useState<BookContact>(
    'book-contact',
    emptyContact,
  )

  const selectedService = computed(() =>
    services.find(service => service.slug === selectedSlug.value) ?? null,
  )

  const continueLabel = computed(() =>
    continueLabels[currentStep.value] ?? 'Continue',
  )

  const propertySummary = computed(() => {
    if (!property.value.type)
      return ''

    const rooms = property.value.bedrooms === 'Studio'
      ? 'Studio'
      : property.value.bedrooms
        ? `${property.value.bedrooms} ${property.value.type === 'office' ? 'rooms' : 'bed'}`
        : ''

    const baths = property.value.bathrooms
      ? `${property.value.bathrooms} bath`
      : ''

    return [
      propertyTypeLabels[property.value.type] ?? property.value.type,
      rooms,
      baths,
      conditionLabels[property.value.condition] ?? '',
    ].filter(Boolean).join(' · ')
  })

  const whenSummary = computed(() => {
    if (!schedule.value.date)
      return ''

    const date = new Date(`${schedule.value.date}T00:00:00`)
    const formatted = Number.isNaN(date.getTime())
      ? schedule.value.date
      : date.toLocaleDateString('en-GB', {
          weekday: 'short',
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        })

    const time = timeLabels[schedule.value.time] ?? ''

    return time ? `${formatted} · ${time}` : formatted
  })

  const whereSummary = computed(() =>
    [
      schedule.value.address,
      schedule.value.city,
      schedule.value.postcode,
    ].filter(Boolean).join(', '),
  )

  function clearError() {
    stepError.value = ''
  }

  function selectService(slug: string) {
    selectedSlug.value = slug
    clearError()
  }

  function toggleAddOn(title: string) {
    const index = selectedAddOns.value.indexOf(title)

    if (index === -1)
      selectedAddOns.value.push(title)
    else
      selectedAddOns.value.splice(index, 1)

    clearError()
  }

  function validate(step: number) {
    if (step === 1 && !selectedSlug.value) {
      stepError.value = 'Choose a service to continue.'
      return false
    }

    if (step === 2) {
      const missing = !property.value.type
        || !property.value.bedrooms
        || !property.value.bathrooms
        || !property.value.condition

      if (missing) {
        stepError.value = 'Tell us the property type, rooms and condition to continue.'
        return false
      }
    }

    if (step === 3) {
      if (!schedule.value.date || schedule.value.date < todayIso()) {
        stepError.value = 'Choose a date from today onwards.'
        return false
      }

      if (!schedule.value.time) {
        stepError.value = 'Choose a time window.'
        return false
      }

      if (schedule.value.address.trim().length < 5) {
        stepError.value = 'Enter the property address.'
        return false
      }

      if (schedule.value.city.trim().length < 2) {
        stepError.value = 'Enter the town or city.'
        return false
      }

      if (!isUkPostcode(schedule.value.postcode)) {
        stepError.value = 'Enter a valid UK postcode, for example SW1A 1AA.'
        return false
      }

      schedule.value.postcode = formatPostcode(schedule.value.postcode)
      schedule.value.address = schedule.value.address.trim()
      schedule.value.city = schedule.value.city.trim()
    }

    if (step === 4) {
      if (contact.value.name.trim().length < 2) {
        stepError.value = 'Enter your name.'
        return false
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.value.email.trim())) {
        stepError.value = 'Enter a valid email address.'
        return false
      }

      const digits = contact.value.phone.replace(/\D/g, '')

      if (digits.length < 10 || digits.length > 15) {
        stepError.value = 'Enter a valid phone number.'
        return false
      }

      contact.value.name = contact.value.name.trim()
      contact.value.email = contact.value.email.trim()
      contact.value.phone = contact.value.phone.trim()
    }

    stepError.value = ''
    return true
  }

  function scrollToWizard() {
    if (import.meta.server)
      return

    nextTick(() => {
      document.getElementById('book-step-title')?.focus({ preventScroll: true })
      document.getElementById('book-wizard')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    })
  }

  function goTo(step: number) {
    if (submitted.value || step < 1 || step > maxReached.value)
      return

    currentStep.value = step
    clearError()
    scrollToWizard()
  }

  function back() {
    if (currentStep.value <= 1 || submitted.value)
      return

    currentStep.value -= 1
    clearError()
    scrollToWizard()
  }

  function continueStep() {
    if (submitted.value)
      return false

    if (!validate(currentStep.value)) {
      scrollToWizard()
      return false
    }

    if (currentStep.value === 5) {
      for (let step = 1; step <= 4; step += 1) {
        if (!validate(step)) {
          currentStep.value = step
          scrollToWizard()
          return false
        }
      }

      submitted.value = true
      scrollToWizard()
      return true
    }

    currentStep.value += 1
    maxReached.value = Math.max(maxReached.value, currentStep.value)
    clearError()
    scrollToWizard()
    return true
  }

  function resetBooking() {
    currentStep.value = 1
    maxReached.value = 1
    submitted.value = false
    stepError.value = ''
    selectedSlug.value = null
    selectedAddOns.value = []
    property.value = emptyProperty()
    schedule.value = emptySchedule()
    contact.value = emptyContact()
    scrollToWizard()
  }

  return {
    currentStep,
    maxReached,
    submitted,
    stepError,
    selectedSlug,
    selectedAddOns,
    property,
    schedule,
    contact,
    selectedService,
    continueLabel,
    propertySummary,
    whenSummary,
    whereSummary,
    todayIso,
    clearError,
    selectService,
    toggleAddOn,
    goTo,
    back,
    continueStep,
    resetBooking,
  }
}
