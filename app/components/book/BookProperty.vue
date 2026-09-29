<script setup lang="ts">
import {
  AppWindow,
  Building2,
  CookingPot,
  HardHat,
  House,
  PawPrint,
  Refrigerator,
  Sofa,
} from '@lucide/vue'

import { addOns } from '~/data/addOns'
import type { AddOnIcon } from '~/data/addOns'
import {
  bathroomChoices,
  bedroomChoices,
  conditionChoices,
  propertyTypes,
  roomChoices,
} from '~/data/book'

const {
  property,
  selectedAddOns,
  stepError,
  clearError,
  toggleAddOn,
} = useBookSelection()

const typeIcons = {
  house: House,
  flat: Building2,
  office: Building2,
}

const addonIcons: Record<AddOnIcon, unknown> = {
  oven: CookingPot,
  windows: AppWindow,
  fridge: Refrigerator,
  upholstery: Sofa,
  pet: PawPrint,
  builders: HardHat,
}

const roomOptions = computed(() =>
  property.value.type === 'office'
    ? roomChoices
    : bedroomChoices,
)

function chooseType(value: string) {
  property.value.type = value

  if (value === 'office' && property.value.bedrooms === 'Studio')
    property.value.bedrooms = ''

  clearError()
}
</script>

<template>
  <div>
    <p class="step-kicker">
      Step 2 of 5
    </p>

    <h2
      id="book-step-title"
      class="step-title"
      tabindex="-1"
    >
      Tell us about the property
    </h2>

    <p class="step-copy">
      A few details help us price the clean properly.
      Add any extras you want included.
    </p>

    <p
      v-if="stepError"
      class="step-note"
      role="alert"
    >
      {{ stepError }}
    </p>

    <div
      class="choice-grid"
      role="radiogroup"
      aria-label="Property type"
    >
      <button
        v-for="option in propertyTypes"
        :key="option.value"
        type="button"
        class="choice"
        :class="{ 'choice--selected': property.type === option.value }"
        role="radio"
        :aria-checked="property.type === option.value"
        @click="chooseType(option.value)"
      >
        <span class="choice__icon">
          <component
            :is="typeIcons[option.value as 'house' | 'flat' | 'office']"
            :size="18"
            :stroke-width="1.75"
          />
        </span>

        <span class="choice__text">
          <strong>{{ option.title }}</strong>
          <span>{{ option.description }}</span>
        </span>
      </button>
    </div>

    <div class="step-block">
      <p class="step-label">
        {{ property.type === 'office' ? 'Rooms' : 'Bedrooms' }}
      </p>

      <div
        class="chip-row"
        role="radiogroup"
        :aria-label="property.type === 'office' ? 'Rooms' : 'Bedrooms'"
      >
        <button
          v-for="option in roomOptions"
          :key="option"
          type="button"
          class="chip"
          :class="{ 'chip--selected': property.bedrooms === option }"
          role="radio"
          :aria-checked="property.bedrooms === option"
          @click="property.bedrooms = option; clearError()"
        >
          {{ option }}
        </button>
      </div>
    </div>

    <div class="step-block">
      <p class="step-label">
        Bathrooms
      </p>

      <div
        class="chip-row"
        role="radiogroup"
        aria-label="Bathrooms"
      >
        <button
          v-for="option in bathroomChoices"
          :key="option"
          type="button"
          class="chip"
          :class="{ 'chip--selected': property.bathrooms === option }"
          role="radio"
          :aria-checked="property.bathrooms === option"
          @click="property.bathrooms = option; clearError()"
        >
          {{ option }}
        </button>
      </div>
    </div>

    <div class="step-block">
      <p class="step-label">
        Condition
      </p>

      <div
        class="choice-grid"
        role="radiogroup"
        aria-label="Property condition"
      >
        <button
          v-for="option in conditionChoices"
          :key="option.value"
          type="button"
          class="choice"
          :class="{ 'choice--selected': property.condition === option.value }"
          role="radio"
          :aria-checked="property.condition === option.value"
          @click="property.condition = option.value; clearError()"
        >
          <span class="choice__text">
            <strong>{{ option.title }}</strong>
            <span>{{ option.description }}</span>
          </span>
        </button>
      </div>
    </div>

    <div class="step-block">
      <p class="step-label">
        Popular add-ons
      </p>

      <p class="step-copy">
        Optional. Choose any extras to include with this clean.
      </p>

      <div class="addon-list">
        <button
          v-for="item in addOns"
          :key="item.title"
          type="button"
          class="addon-pick"
          :class="{
            'addon-pick--selected': selectedAddOns.includes(item.title),
          }"
          :aria-pressed="selectedAddOns.includes(item.title)"
          @click="toggleAddOn(item.title)"
        >
          <span class="addon-pick__icon">
            <component
              :is="addonIcons[item.icon]"
              :size="18"
              :stroke-width="1.75"
            />
          </span>

          <span class="addon-pick__text">
            <strong>{{ item.title }}</strong>
            <span>{{ item.description }}</span>
          </span>
        </button>
      </div>
    </div>
  </div>
</template>
