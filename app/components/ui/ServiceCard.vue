<script setup lang="ts">
import {
  Armchair,
  Building2,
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
  shortDescription: string
  icon: ServiceIcon
  image: string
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
  <NuxtLink
    :to="`/services/${slug}`"
    class="service-card"
  >
    <div
      class="service-card__image"
      :style="{
        backgroundImage: `url('${image}')`,
      }"
    />

    <div class="service-card__body">
      <div class="service-card__icon">
        <component
          :is="iconMap[props.icon]"
          :size="27"
          :stroke-width="1.65"
        />
      </div>

      <h3 class="service-card__title">
        {{ title }}
      </h3>

      <p class="service-card__description">
        {{ shortDescription }}
      </p>
    </div>
  </NuxtLink>
</template>

<style scoped>
.service-card {
  display: flex;
  flex-direction: column;

  min-width: 0;
  height: 100%;

  overflow: hidden;

  color: var(--color-text);

  background: var(--color-white);

  border:
    1px solid
    rgb(7 27 44 / 8%);

  border-radius: 7px;

  box-shadow:
    0 2px 8px
    rgb(7 27 44 / 4%);

  transition:
    transform var(--transition-fast),
    box-shadow var(--transition-fast),
    border-color var(--transition-fast);
}

.service-card:hover {
  transform: translateY(-3px);

  border-color:
    rgb(25 118 105 / 24%);

  box-shadow:
    0 10px 28px
    rgb(7 27 44 / 8%);
}

/* ---------------------------------
   Image
---------------------------------- */

.service-card__image {
  width: 100%;

  aspect-ratio: 1.3 / 1;

  flex: 0 0 auto;

  background-color:
    var(--color-green-50);

  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;

  transition:
    transform
    var(--transition-base);
}

.service-card:hover
.service-card__image {
  transform: scale(1.012);
}

/* ---------------------------------
   Body
---------------------------------- */

.service-card__body {
  display: flex;

  flex-direction: column;

  flex: 1;

  padding:
    0.85rem
    0.85rem
    0.95rem;
}

.service-card__icon {
  display: grid;

  place-items: center;

  width: fit-content;

  margin-bottom: 0.42rem;

  color: var(--color-green-700);
}

.service-card__title {
  margin: 0;

  color: var(--color-navy-950);

  font-size: 0.89rem;

  font-weight: var(--weight-semibold);

  line-height: 1.16;

  letter-spacing: -0.025em;
}

.service-card__description {
  margin-top: 0.48rem;

  color: var(--color-neutral-600);

  font-size: 0.7rem;

  line-height: 1.42;
}

@media (max-width: 900px) {
  .service-card__title {
    font-size: 0.94rem;
  }

  .service-card__description {
    font-size: 0.75rem;
  }
}
</style>
