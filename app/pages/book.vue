<script setup lang="ts">
useHead({
  title: 'Book a Clean | AJA Removals',
  meta: [
    {
      name: 'description',
      content:
        'Tell us about your property and get a clear, upfront cleaning quote with no hidden fees.',
    },
  ],
})

const { currentStep, submitted } = useBookSelection()
</script>

<template>
  <div>
    <BookHero />

    <BookStepper />

    <BookWizard />

    <BookAddOns v-if="currentStep === 1 && !submitted" />

    <BookAssist v-if="currentStep === 1 && !submitted" />

    <BookCta />
  </div>
</template>
