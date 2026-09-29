<script setup lang="ts">
import {
  Leaf,
  Shield,
  ShieldCheck,
  Users,
} from '@lucide/vue'

import type {
  BenefitIcon,
} from '~/data/servicesPage'

const props = defineProps<{
  icon: BenefitIcon
  title: string
  description: string
}>()

const iconMap = {
  shield: Shield,
  leaf: Leaf,
  insured: ShieldCheck,
  team: Users,
}
</script>

<template>
  <article class="benefit-card">
    <div class="benefit-card__icon">
      <component
        :is="iconMap[props.icon]"
        :size="22"
        :stroke-width="1.75"
      />
    </div>

    <h3 class="benefit-card__title">
      {{ title }}
    </h3>

    <p class="benefit-card__description">
      {{ description }}
    </p>
  </article>
</template>

<style scoped>
.benefit-card {
  display: flex;

  flex-direction: column;
  align-items: flex-start;

  min-width: 0;
  height: 100%;

  padding:
    1.15rem
    1rem
    1.2rem;

  background: var(--color-white);

  border-radius: var(--radius-lg);

  box-shadow:
    0 8px 24px
    rgb(7 27 44 / 5%);
}

.benefit-card__icon {
  display: grid;

  place-items: center;

  margin-bottom: 0.7rem;

  color: var(--color-green-700);
}

.benefit-card__title {
  color: var(--color-navy-950);

  font-size: 0.95rem;

  font-weight: var(--weight-semibold);

  line-height: 1.25;

  letter-spacing: -0.03em;
}

.benefit-card__description {
  margin-top: 0.35rem;

  color: var(--color-neutral-600);

  font-size: 0.78rem;

  line-height: 1.45;
}
</style>
