<script setup lang="ts">
import { bookServiceBlurbs } from '~/data/book'

const {
  selectedService,
  selectedAddOns,
  propertySummary,
  whenSummary,
  whereSummary,
  contact,
  goTo,
} = useBookSelection()

const serviceLine = computed(() => {
  if (!selectedService.value)
    return ''

  const blurb = bookServiceBlurbs[selectedService.value.slug]

  return blurb
    ? `${selectedService.value.title}. ${blurb}`
    : selectedService.value.title
})
</script>

<template>
  <div>
    <p class="step-kicker">
      Step 5 of 5
    </p>

    <h2
      id="book-step-title"
      class="step-title"
      tabindex="-1"
    >
      Review and confirm
    </h2>

    <p class="step-copy">
      Check everything looks right. You won’t be charged until you accept the quote.
    </p>

    <div class="review-list">
      <article class="review-block">
        <header>
          <h3>Service</h3>

          <button
            type="button"
            @click="goTo(1)"
          >
            Edit
          </button>
        </header>

        <p>{{ serviceLine }}</p>
      </article>

      <article class="review-block">
        <header>
          <h3>Property</h3>

          <button
            type="button"
            @click="goTo(2)"
          >
            Edit
          </button>
        </header>

        <p>{{ propertySummary }}</p>

        <p>
          {{
            selectedAddOns.length
              ? selectedAddOns.join(', ')
              : 'No add-ons selected.'
          }}
        </p>
      </article>

      <article class="review-block">
        <header>
          <h3>Date and address</h3>

          <button
            type="button"
            @click="goTo(3)"
          >
            Edit
          </button>
        </header>

        <p>{{ whenSummary }}</p>
        <p>{{ whereSummary }}</p>
      </article>

      <article class="review-block">
        <header>
          <h3>Your details</h3>

          <button
            type="button"
            @click="goTo(4)"
          >
            Edit
          </button>
        </header>

        <p>{{ contact.name }}</p>
        <p>{{ contact.email }} · {{ contact.phone }}</p>
        <p v-if="contact.notes">
          {{ contact.notes }}
        </p>
      </article>
    </div>
  </div>
</template>
