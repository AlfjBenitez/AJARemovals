<script setup lang="ts">
import {
  BadgeCheck,
  CalendarDays,
  PoundSterling,
  ShieldCheck,
} from '@lucide/vue'

import type {
  FeatureIcon,
} from '~/data/features'

const props = defineProps<{
  icon: FeatureIcon
  title: string
  description: string
}>()

const iconMap = {
  price: PoundSterling,
  standards: BadgeCheck,
  calendar: CalendarDays,
  security: ShieldCheck,
}
</script>

<template>
  <article class="feature-card">
    <div class="feature-card__icon">
      <component
        :is="iconMap[props.icon]"
        :size="19"
        :stroke-width="1.8"
      />
    </div>

    <h3 class="feature-card__title">
      {{ title }}
    </h3>

    <p class="feature-card__description">
      {{ description }}
    </p>
  </article>
</template>

<style scoped>
.feature-card {
  display: flex;

  flex-direction: column;
  align-items: flex-start;

  min-width: 0;

  padding:
    1rem
    1.25rem
    1.05rem;

  background:
    var(--color-white);

  border-radius: 8px;

  box-shadow:
    0 5px 16px
    rgb(0 0 0 / 7%);
}

.feature-card__icon {
  display: grid;

  place-items: center;

  width: 30px;
  height: 30px;

  margin-bottom: 0.55rem;

  color:
    var(--color-white);

  background:
    var(--color-green-700);

  border-radius:
    var(--radius-pill);
}

.feature-card__title {
  color:
    var(--color-navy-950);

  font-size: 0.84rem;
  font-weight:
    var(--weight-semibold);

  line-height: 1.2;

  letter-spacing: -0.025em;
}

.feature-card__description {
  max-width: 16rem;

  margin-top: 0.25rem;

  color:
    var(--color-neutral-600);

  font-size: 0.68rem;

  line-height: 1.4;
}
</style>
