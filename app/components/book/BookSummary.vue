<script setup lang="ts">
import {
  CalendarDays,
  CreditCard,
  House,
  ShieldCheck,
  Tag,
  Users,
} from '@lucide/vue'

import {
  bookReasons,
  bookServiceBlurbs,
  bookServiceImages,
} from '~/data/book'

const { selectedService, selectedAddOns, propertySummary, whenSummary, whereSummary } = useBookSelection()

const iconMap = {
  calendar: CalendarDays,
  card: CreditCard,
  shield: ShieldCheck,
  tag: Tag,
  people: Users,
}

const selectedImage = computed(() =>
  selectedService.value
    ? bookServiceImages[selectedService.value.slug]
    : null,
)
</script>

<template>
  <aside class="book-summary">
    <div class="booking-card">
      <h2 class="booking-card__title">
        Your booking
      </h2>

      <p class="booking-card__intro">
        Your selections will appear here.
      </p>

      <div
        v-if="selectedService && selectedImage"
        class="booking-card__selected"
      >
        <img
          :src="selectedImage.src"
          :alt="selectedImage.alt"
        >

        <div>
          <strong>{{ selectedService.title }}</strong>
          <p>{{ bookServiceBlurbs[selectedService.slug] }}</p>
        </div>
      </div>

      <ul
        v-if="propertySummary || whenSummary || whereSummary || selectedAddOns.length"
        class="booking-card__facts"
      >
        <li v-if="propertySummary">
          <span>Property</span>
          <strong>{{ propertySummary }}</strong>
        </li>

        <li v-if="selectedAddOns.length">
          <span>Add-ons</span>
          <strong>{{ selectedAddOns.join(', ') }}</strong>
        </li>

        <li v-if="whenSummary">
          <span>When</span>
          <strong>{{ whenSummary }}</strong>
        </li>

        <li v-if="whereSummary">
          <span>Where</span>
          <strong>{{ whereSummary }}</strong>
        </li>
      </ul>

      <div
        v-else
        class="booking-card__empty"
      >
        <span class="booking-card__mark">
          <House
            :size="22"
            :stroke-width="1.75"
          />
        </span>

        <strong>No service selected yet.</strong>

        <p>Choose a service to get started.</p>
      </div>
    </div>

    <div class="book-reasons">
      <h2 class="book-reasons__title">
        Why book with AJA?
      </h2>

      <ul>
        <li
          v-for="reason in bookReasons"
          :key="reason.title"
        >
          <span class="book-reasons__icon">
            <component
              :is="iconMap[reason.icon]"
              :size="16"
              :stroke-width="1.8"
            />
          </span>

          <span>
            <strong>{{ reason.title }}</strong>
            <span>{{ reason.description }}</span>
          </span>
        </li>
      </ul>
    </div>
  </aside>
</template>

<style scoped>
.book-summary {
  position: sticky;

  top: 1rem;

  display: grid;

  gap: 1.15rem;
}

.booking-card {
  padding:
    1.15rem
    1.1rem
    1.2rem;

  background: var(--color-white);

  border:
    1px solid
    rgb(7 27 44 / 7%);

  border-radius: var(--radius-lg);

  box-shadow:
    0 8px 24px
    rgb(7 27 44 / 4%);
}

.booking-card__title,
.book-reasons__title {
  color: var(--color-navy-950);

  font-size: 1.05rem;

  font-weight: var(--weight-semibold);

  line-height: 1.2;

  letter-spacing: -0.03em;
}

.booking-card__intro {
  margin-top: 0.25rem;

  color: var(--color-neutral-600);

  font-size: 0.8rem;
}

.booking-card__empty,
.booking-card__selected {
  margin-top: 0.9rem;

  padding: 1rem 0.85rem;

  text-align: center;

  background: var(--color-neutral-50);

  border-radius: 12px;
}

.booking-card__empty strong,
.booking-card__selected strong {
  display: block;

  color: var(--color-navy-950);

  font-size: 0.9rem;
}

.booking-card__empty p,
.booking-card__selected p {
  margin-top: 0.2rem;

  color: var(--color-neutral-600);

  font-size: 0.78rem;

  line-height: 1.4;
}

.booking-card__mark {
  display: grid;

  place-items: center;

  width: 42px;
  height: 42px;

  margin:
    0 auto
    0.65rem;

  color: var(--color-green-700);

  background: var(--color-green-100);

  border-radius: var(--radius-pill);
}

.booking-card__selected {
  display: grid;

  grid-template-columns:
    72px
    minmax(0, 1fr);

  gap: 0.75rem;

  text-align: left;
}

.booking-card__selected img {
  width: 72px;
  height: 72px;

  object-fit: cover;

  border-radius: 10px;
}

.booking-card__facts {
  display: grid;

  gap: 0.7rem;

  margin-top: 0.85rem;
}

.booking-card__facts li {
  display: grid;

  gap: 0.12rem;
}

.booking-card__facts span {
  color: var(--color-neutral-500);

  font-size: 0.68rem;
  font-weight: var(--weight-semibold);

  letter-spacing: 0.04em;

  text-transform: uppercase;
}

.booking-card__facts strong {
  color: var(--color-navy-950);

  font-size: 0.8rem;
  font-weight: var(--weight-semibold);

  line-height: 1.35;
}

.book-reasons ul {
  display: grid;

  gap: 0.8rem;

  margin-top: 0.9rem;
}

.book-reasons li {
  display: flex;

  align-items: flex-start;

  gap: 0.65rem;
}

.book-reasons strong,
.book-reasons li span span {
  display: block;
}

.book-reasons strong {
  color: var(--color-navy-950);

  font-size: 0.84rem;
  font-weight: var(--weight-semibold);

  line-height: 1.25;
}

.book-reasons li span span {
  margin-top: 0.08rem;

  color: var(--color-neutral-600);

  font-size: 0.75rem;

  line-height: 1.35;
}

.book-reasons__icon {
  display: grid;

  place-items: center;

  width: 28px;
  height: 28px;

  flex: 0 0 auto;

  color: var(--color-green-700);

  background: var(--color-green-100);

  border-radius: 8px;
}

@media (max-width: 860px) {
  .book-summary {
    position: static;
  }
}
</style>
