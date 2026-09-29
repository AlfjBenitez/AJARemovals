<script setup lang="ts">
const {
  contact,
  stepError,
  clearError,
} = useBookSelection()
</script>

<template>
  <div>
    <p class="step-kicker">
      Step 4 of 5
    </p>

    <h2
      id="book-step-title"
      class="step-title"
      tabindex="-1"
    >
      Your details
    </h2>

    <p class="step-copy">
      We’ll use these to send your quote and confirm the visit.
    </p>

    <p
      v-if="stepError"
      class="step-note"
      role="alert"
    >
      {{ stepError }}
    </p>

    <div class="field-grid">
      <label class="field">
        <span>Full name</span>

        <input
          v-model="contact.name"
          type="text"
          name="name"
          autocomplete="name"
          placeholder="Alex Morgan"
          @input="clearError()"
        >
      </label>

      <label class="field">
        <span>Email</span>

        <input
          v-model="contact.email"
          type="email"
          name="email"
          autocomplete="email"
          placeholder="you@email.com"
          @input="clearError()"
        >
      </label>

      <label class="field">
        <span>Phone</span>

        <input
          v-model="contact.phone"
          type="tel"
          name="phone"
          autocomplete="tel"
          placeholder="07123 456789"
          @input="clearError()"
        >
      </label>

      <label class="field field--wide">
        <span>Notes (optional)</span>

        <textarea
          v-model="contact.notes"
          name="notes"
          rows="4"
          placeholder="Access details, pets, or anything else we should know"
          @input="clearError()"
        />
      </label>
    </div>
  </div>
</template>
