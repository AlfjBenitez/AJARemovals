<script setup lang="ts">
import {
  BadgeCheck,
  CalendarDays,
  CreditCard,
  Leaf,
  ShieldCheck,
  UsersRound,
} from '@lucide/vue'

import type { TrustIcon } from '~/data/trust'

const props = defineProps<{
  icon: TrustIcon
  title: string
  description: string
}>()

const iconMap = {
  shield: ShieldCheck,
  payment: CreditCard,
  calendar: CalendarDays,
  team: UsersRound,
  leaf: Leaf,
  badge: BadgeCheck,
}
</script>

<template>
  <div class="trust-item">
    <div class="trust-item__icon">
      <component
        :is="iconMap[props.icon]"
        :size="23"
        :stroke-width="1.7"
      />
    </div>

    <div class="trust-item__content">
      <strong class="trust-item__title">
        {{ title }}
      </strong>

      <span class="trust-item__description">
        {{ description }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.trust-item {
  display: flex;

  align-items: flex-start;

  gap: 0.7rem;
}

.trust-item__icon {
  display: grid;

  place-items: center;

  flex: 0 0 auto;

  color: var(--color-green-700);
}

.trust-item__content {
  display: grid;

  gap: 0.08rem;
}

.trust-item__title {
  color: var(--color-navy-950);

  font-size: 0.68rem;
  font-weight: var(--weight-semibold);

  line-height: 1.3;

  white-space: nowrap;
}

.trust-item__description {
  color: var(--color-neutral-600);

  font-size: 0.56rem;

  line-height: 1.4;

  white-space: nowrap;
}
</style>
