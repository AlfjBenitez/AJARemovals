<script setup lang="ts">
import {
  AppWindow,
  CookingPot,
  HardHat,
  PawPrint,
  Refrigerator,
  Sofa,
} from '@lucide/vue'

import { addOns } from '~/data/addOns'
import type { AddOnIcon } from '~/data/addOns'

const descriptions: Record<string, string> = {
  'Pet Hair Removal': 'Remove stubborn pet hair',
}

const iconMap: Record<AddOnIcon, unknown> = {
  oven: CookingPot,
  windows: AppWindow,
  fridge: Refrigerator,
  upholstery: Sofa,
  pet: PawPrint,
  builders: HardHat,
}
</script>

<template>
  <section
    class="book-addons"
    aria-labelledby="book-addons-title"
  >
    <PageContainer>
      <h2
        id="book-addons-title"
        class="book-addons__title"
      >
        Popular add-ons
      </h2>

      <p class="book-addons__description">
        You can add these extras on the next step.
      </p>

      <ul class="book-addons__list">
        <li
          v-for="item in addOns"
          :key="item.title"
        >
          <span class="book-addons__icon">
            <component
              :is="iconMap[item.icon]"
              :size="18"
              :stroke-width="1.75"
            />
          </span>

          <span>
            <strong>{{ item.title }}</strong>
            <span>{{ descriptions[item.title] ?? item.description }}</span>
          </span>
        </li>
      </ul>
    </PageContainer>
  </section>
</template>

<style scoped>
.book-addons {
  padding-block:
    0.5rem
    1.5rem;

  background: var(--color-neutral-50);
}

.book-addons__title {
  color: var(--color-navy-950);

  font-size:
    clamp(
      1.35rem,
      2vw,
      1.6rem
    );

  font-weight: var(--weight-semibold);

  letter-spacing: -0.035em;
}

.book-addons__description {
  margin-top: 0.3rem;

  color: var(--color-neutral-600);

  font-size: 0.92rem;
}

.book-addons__list {
  display: grid;

  grid-template-columns:
    repeat(
      6,
      minmax(0, 1fr)
    );

  gap: 0.75rem;

  margin-top: 1rem;
}

.book-addons__list li {
  display: flex;

  align-items: flex-start;

  gap: 0.65rem;

  min-width: 0;

  padding:
    0.85rem
    0.75rem;

  background: var(--color-white);

  border:
    1px solid
    rgb(7 27 44 / 8%);

  border-radius: 12px;
}

.book-addons__icon {
  display: grid;

  place-items: center;

  width: 36px;
  height: 36px;

  flex: 0 0 auto;

  color: var(--color-green-700);

  background: var(--color-green-100);

  border-radius: 10px;
}

.book-addons__list strong,
.book-addons__list li > span > span {
  display: block;
}

.book-addons__list strong {
  color: var(--color-navy-950);

  font-size: 0.8rem;
  font-weight: var(--weight-semibold);

  line-height: 1.25;
}

.book-addons__list li > span > span {
  margin-top: 0.15rem;

  color: var(--color-neutral-600);

  font-size: 0.7rem;

  line-height: 1.35;
}

@media (max-width: 1100px) {
  .book-addons__list {
    grid-template-columns:
      repeat(
        3,
        minmax(0, 1fr)
      );
  }
}

@media (max-width: 700px) {
  .book-addons__list {
    grid-template-columns:
      repeat(
        2,
        minmax(0, 1fr)
      );
  }
}

@media (max-width: 460px) {
  .book-addons__list {
    grid-template-columns: 1fr;
  }
}
</style>
