<script setup lang="ts">
import {
  CookingPot,
  HardHat,
  PawPrint,
  Refrigerator,
  Sofa,
  AppWindow,
} from '@lucide/vue'

import type {
  AddOnIcon,
} from '~/data/addOns'

const props = defineProps<{
  icon: AddOnIcon
  title: string
  description: string
}>()

const iconMap = {
  oven: CookingPot,
  windows: AppWindow,
  fridge: Refrigerator,
  upholstery: Sofa,
  pet: PawPrint,
  builders: HardHat,
}
</script>

<template>
  <div class="add-on-item">
    <div class="add-on-item__icon">
      <component
        :is="iconMap[props.icon]"
        :size="20"
        :stroke-width="1.75"
      />
    </div>

    <div class="add-on-item__copy">
      <h3 class="add-on-item__title">
        {{ title }}
      </h3>

      <p class="add-on-item__description">
        {{ description }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.add-on-item {
  display: flex;

  align-items: flex-start;

  gap: 0.75rem;

  min-width: 0;

  padding:
    1.05rem
    0.95rem;

  transition:
    background-color
    var(--transition-fast);
}

.add-on-item:hover {
  background: var(--color-green-50);
}

.add-on-item__icon {
  display: grid;

  place-items: center;

  width: 40px;
  height: 40px;

  flex: 0 0 auto;

  color: var(--color-green-700);

  background: var(--color-green-100);

  border-radius: 10px;
}

.add-on-item__copy {
  min-width: 0;
}

.add-on-item__title {
  color: var(--color-navy-950);

  font-size: 0.84rem;

  font-weight: var(--weight-semibold);

  line-height: 1.25;

  letter-spacing: -0.025em;
}

.add-on-item__description {
  margin-top: 0.18rem;

  color: var(--color-neutral-600);

  font-size: 0.72rem;

  line-height: 1.4;
}
</style>
