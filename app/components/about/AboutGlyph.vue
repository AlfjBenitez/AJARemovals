<script setup lang="ts">
import {
  ClipboardCheck,
  CreditCard,
  Heart,
  House,
  Leaf,
  Recycle,
  Shield,
  ShieldCheck,
  Sparkles,
  User,
  Users,
} from '@lucide/vue'

import type { AboutIcon } from '~/data/about'

const props = withDefaults(
  defineProps<{
    name: AboutIcon
    size?: number
  }>(),
  {
    size: 22,
  },
)

const iconMap = {
  shield: ShieldCheck,
  sparkles: Sparkles,
  people: Users,
  payment: CreditCard,
  home: House,
  leaf: Leaf,
  heart: Heart,
  relationships: Users,
  quality: Shield,
  care: Leaf,
  integrity: Users,
  sustainability: Recycle,
  vetted: User,
  trained: ClipboardCheck,
  insured: Shield,
  equipment: Leaf,
}
</script>

<template>
  <component
    :is="iconMap[props.name]"
    :size="size"
    :stroke-width="1.75"
  />
</template>
