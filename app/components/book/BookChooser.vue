<script setup lang="ts">
import {
  Armchair,
  Building2,
  Check,
  House,
  KeyRound,
  Sparkles,
  Truck,
} from '@lucide/vue'

import {
  bookServiceBlurbs,
  bookServiceImages,
} from '~/data/book'
import { services } from '~/data/services'
import type { ServiceIcon } from '~/data/services'

const {
  selectedSlug,
  stepError,
  selectService,
} = useBookSelection()

const iconMap: Record<ServiceIcon, unknown> = {
  home: House,
  sparkles: Sparkles,
  key: KeyRound,
  truck: Truck,
  building: Building2,
  sofa: Armchair,
}

function blurb(slug: string) {
  return bookServiceBlurbs[slug] ?? ''
}

function image(slug: string) {
  return bookServiceImages[slug]
}
</script>

<template>
  <div class="book-chooser">
    <p class="book-chooser__step">
      Step 1 of 5
    </p>

    <h2
      id="book-step-title"
      class="book-chooser__title"
      tabindex="-1"
    >
      What service do you need?
    </h2>

    <p class="book-chooser__description">
      Choose the type of clean that best fits your needs.
    </p>

    <p
      v-if="stepError"
      class="book-chooser__note"
      role="alert"
    >
      {{ stepError }}
    </p>

        <div
          class="book-chooser__grid"
          role="radiogroup"
          aria-label="Choose a service"
        >
          <button
            v-for="service in services"
            :key="service.slug"
            type="button"
            class="service-option"
            :class="{
              'service-option--selected':
                selectedSlug === service.slug,
            }"
            role="radio"
            :aria-checked="selectedSlug === service.slug"
            @click="selectService(service.slug)"
          >
            <img
              :src="image(service.slug)?.src"
              :alt="image(service.slug)?.alt || service.title"
              class="service-option__image"
            >

            <span class="service-option__body">
              <span class="service-option__heading">
                <span class="service-option__icon">
                  <component
                    :is="iconMap[service.icon]"
                    :size="18"
                    :stroke-width="1.75"
                  />
                </span>

                <span class="service-option__title">
                  {{ service.title }}
                </span>

                <span
                  class="service-option__radio"
                  aria-hidden="true"
                >
                  <Check
                    v-if="selectedSlug === service.slug"
                    :size="13"
                    :stroke-width="2.6"
                  />
                </span>
              </span>

              <span class="service-option__blurb">
                {{ blurb(service.slug) }}
              </span>
            </span>
          </button>
    </div>
  </div>
</template>

<style scoped>
.book-chooser__step {
  color: var(--color-green-800);

  font-size: 0.72rem;
  font-weight: var(--weight-semibold);

  letter-spacing: 0.06em;

  text-transform: uppercase;
}

.book-chooser__title {
  margin-top: 0.35rem;

  color: var(--color-navy-950);

  font-size:
    clamp(
      1.7rem,
      2.4vw,
      2.15rem
    );

  font-weight: var(--weight-semibold);

  line-height: 1.1;

  letter-spacing: -0.04em;
}

.book-chooser__description {
  margin-top: 0.4rem;

  color: var(--color-neutral-600);

  font-size: 0.95rem;
}

.book-chooser__note {
  margin-top: 0.75rem;

  color: var(--color-green-900);

  font-size: 0.9rem;
  font-weight: var(--weight-semibold);
}

.book-chooser__grid {
  display: grid;

  grid-template-columns:
    repeat(
      3,
      minmax(0, 1fr)
    );

  gap: 0.8rem;

  margin-top: 1.15rem;
}

.service-option {
  display: flex;

  flex-direction: column;

  min-width: 0;

  padding: 0;

  overflow: hidden;

  text-align: left;

  background: var(--color-white);

  border:
    2px solid
    rgb(7 27 44 / 8%);

  border-radius: 12px;

  box-shadow:
    0 6px 18px
    rgb(7 27 44 / 4%);

  cursor: pointer;

  transition:
    border-color var(--transition-fast),
    box-shadow var(--transition-fast),
    transform var(--transition-fast);
}

.service-option:hover {
  border-color:
    rgb(25 118 105 / 35%);

  transform: translateY(-2px);
}

.service-option:focus-visible {
  outline:
    3px solid
    var(--color-green-200);

  outline-offset: 2px;
}

.service-option--selected {
  border-color: var(--color-green-700);

  box-shadow:
    0 8px 22px
    rgb(7 84 72 / 10%);
}

.service-option__image {
  width: 100%;

  aspect-ratio: 16 / 9;

  object-fit: cover;

  background: var(--color-green-50);
}

.service-option__body {
  display: flex;

  flex-direction: column;

  gap: 0.35rem;

  padding:
    0.75rem
    0.75rem
    0.85rem;
}

.service-option__heading {
  display: grid;

  grid-template-columns:
    auto
    minmax(0, 1fr)
    auto;

  align-items: start;

  gap: 0.4rem;
}

.service-option__icon {
  display: grid;

  place-items: center;

  color: var(--color-green-700);
}

.service-option__title {
  color: var(--color-navy-950);

  font-size: 0.9rem;
  font-weight: var(--weight-semibold);

  line-height: 1.25;

  letter-spacing: -0.02em;
}

.service-option__blurb {
  color: var(--color-neutral-600);

  font-size: 0.75rem;

  line-height: 1.4;
}

.service-option__radio {
  display: grid;

  place-items: center;

  width: 22px;
  height: 22px;

  color: var(--color-white);

  background: var(--color-white);

  border:
    1.5px solid
    var(--color-neutral-300);

  border-radius: var(--radius-pill);
}

.service-option--selected .service-option__radio {
  background: var(--color-green-700);

  border-color: var(--color-green-700);
}

@media (max-width: 860px) {
  .book-chooser__grid {
    grid-template-columns:
      repeat(
        2,
        minmax(0, 1fr)
      );
  }
}

@media (max-width: 560px) {
  .book-chooser__grid {
    grid-template-columns: 1fr;
  }
}
</style>
