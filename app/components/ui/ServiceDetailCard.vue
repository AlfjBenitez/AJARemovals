<script setup lang="ts">
import {
  Armchair,
  ArrowRight,
  Building2,
  Check,
  House,
  KeyRound,
  Sparkles,
  Truck,
} from '@lucide/vue'

import type {
  ServiceIcon,
} from '~/data/services'

const props = defineProps<{
  slug: string
  title: string
  description: string
  icon: ServiceIcon
  image: string
  imageAlt: string
  includes: string[]
}>()

const iconMap = {
  home: House,
  sparkles: Sparkles,
  key: KeyRound,
  truck: Truck,
  building: Building2,
  sofa: Armchair,
}
</script>

<template>
  <article class="service-detail-card">
    <img
      :src="image"
      :alt="imageAlt"
      class="service-detail-card__image"
    >

    <div class="service-detail-card__body">
      <div class="service-detail-card__heading">
        <div class="service-detail-card__icon">
          <component
            :is="iconMap[props.icon]"
            :size="18"
            :stroke-width="1.75"
          />
        </div>

        <h3 class="service-detail-card__title">
          {{ title }}
        </h3>
      </div>

      <p class="service-detail-card__description">
        {{ description }}
      </p>

      <ul class="service-detail-card__includes">
        <li
          v-for="item in includes"
          :key="item"
        >
          <Check
            class="service-detail-card__check"
            :size="15"
            :stroke-width="2.4"
          />

          <span>{{ item }}</span>
        </li>
      </ul>

      <div class="service-detail-card__actions">
        <AppButton
          :to="`/services/${slug}`"
          variant="outline"
          size="sm"
          class="service-detail-card__learn"
        >
          Learn more

          <ArrowRight
            :size="15"
            :stroke-width="2"
          />
        </AppButton>

        <NuxtLink
          :to="`/services/${slug}`"
          class="service-detail-card__more"
          :aria-label="`Learn more about ${title}`"
        >
          <ArrowRight
            :size="16"
            :stroke-width="2"
          />
        </NuxtLink>
      </div>
    </div>
  </article>
</template>

<style scoped>
.service-detail-card {
  display: flex;

  flex-direction: column;

  min-width: 0;
  height: 100%;

  overflow: hidden;

  background: var(--color-white);

  border:
    1px solid
    rgb(7 27 44 / 8%);

  border-radius: var(--radius-lg);

  box-shadow:
    0 8px 28px
    rgb(7 27 44 / 6%);

  transition:
    transform var(--transition-fast),
    box-shadow var(--transition-fast),
    border-color var(--transition-fast);
}

.service-detail-card:hover {
  transform: translateY(-3px);

  border-color:
    rgb(25 118 105 / 24%);

  box-shadow:
    0 14px 34px
    rgb(7 27 44 / 8%);
}

.service-detail-card__image {
  width: 100%;

  aspect-ratio: 16 / 10;

  flex: 0 0 auto;

  object-fit: cover;

  background: var(--color-green-50);
}

.service-detail-card__body {
  display: flex;

  flex-direction: column;

  flex: 1;

  padding:
    1rem
    1.05rem
    1.05rem;
}

.service-detail-card__heading {
  display: flex;

  align-items: center;

  gap: 0.7rem;
}

.service-detail-card__icon {
  display: grid;

  place-items: center;

  width: 36px;
  height: 36px;

  flex: 0 0 auto;

  color: var(--color-green-700);

  background: var(--color-green-100);

  border-radius: 10px;
}

.service-detail-card__title {
  color: var(--color-navy-950);

  font-size: 1.02rem;

  font-weight: var(--weight-semibold);

  line-height: 1.2;

  letter-spacing: -0.03em;
}

.service-detail-card__description {
  margin-top: 0.7rem;

  color: var(--color-neutral-600);

  font-size: 0.84rem;

  line-height: 1.5;
}

.service-detail-card__includes {
  display: grid;

  gap: 0.42rem;

  margin-top: 0.85rem;
}

.service-detail-card__includes li {
  display: flex;

  align-items: flex-start;

  gap: 0.45rem;

  color: var(--color-neutral-700);

  font-size: 0.78rem;

  line-height: 1.35;
}

.service-detail-card__check {
  flex: 0 0 auto;

  margin-top: 0.08rem;

  color: var(--color-green-700);
}

.service-detail-card__actions {
  display: flex;

  justify-content: space-between;
  align-items: center;

  gap: 0.75rem;

  margin-top: auto;

  padding-top: 1.1rem;
}

.service-detail-card__actions :deep(.button) {
  min-height: 36px;

  padding-inline: 0.9rem;

  border-radius: var(--radius-pill);

  font-size: 0.78rem;
}

.service-detail-card__more {
  display: grid;

  place-items: center;

  width: 36px;
  height: 36px;

  flex: 0 0 auto;

  color: var(--color-navy-900);

  background: var(--color-white);

  border:
    1px solid
    var(--color-border);

  border-radius: var(--radius-pill);

  transition:
    border-color var(--transition-fast),
    color var(--transition-fast),
    transform var(--transition-fast);
}

.service-detail-card__more:hover {
  color: var(--color-green-800);

  border-color: var(--color-green-600);

  transform: translateY(-1px);
}

.service-detail-card__more:focus-visible {
  outline:
    3px solid
    var(--color-green-200);

  outline-offset: 2px;
}
</style>
