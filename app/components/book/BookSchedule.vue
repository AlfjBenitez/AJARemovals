<script setup lang="ts">
import { timeWindows } from '~/data/book'

const {
  schedule,
  stepError,
  todayIso,
  clearError,
} = useBookSelection()
</script>

<template>
  <div>
    <p class="step-kicker">
      Step 3 of 5
    </p>

    <h2
      id="book-step-title"
      class="step-title"
      tabindex="-1"
    >
      When and where?
    </h2>

    <p class="step-copy">
      Pick a date that suits you and tell us where to come.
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
        <span>Preferred date</span>

        <input
          v-model="schedule.date"
          type="date"
          name="date"
          :min="todayIso()"
          required
          @input="clearError()"
        >
      </label>

      <div class="field field--wide">
        <span>Time window</span>

        <div
          class="chip-row"
          role="radiogroup"
          aria-label="Time window"
        >
          <button
            v-for="option in timeWindows"
            :key="option.value"
            type="button"
            class="chip"
            :class="{ 'chip--selected': schedule.time === option.value }"
            role="radio"
            :aria-checked="schedule.time === option.value"
            @click="schedule.time = option.value; clearError()"
          >
            {{ option.title }}
          </button>
        </div>
      </div>

      <label class="field field--wide">
        <span>Address</span>

        <input
          v-model="schedule.address"
          type="text"
          name="address"
          autocomplete="street-address"
          placeholder="Street and number"
          @input="clearError()"
        >
      </label>

      <label class="field">
        <span>Town or city</span>

        <input
          v-model="schedule.city"
          type="text"
          name="city"
          autocomplete="address-level2"
          placeholder="London"
          @input="clearError()"
        >
      </label>

      <label class="field">
        <span>Postcode</span>

        <input
          v-model="schedule.postcode"
          type="text"
          name="postcode"
          autocomplete="postal-code"
          placeholder="SW1A 1AA"
          @input="clearError()"
        >
      </label>
    </div>
  </div>
</template>
