<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'default' | 'inverse'
  }>(),
  {
    variant: 'default',
  },
)
</script>

<template>
  <span
    class="badge"
    :class="`badge--${variant}`"
  >
    <slot />
  </span>
</template>

<style scoped>
.badge {
  display: inline-flex;

  align-items: center;
  justify-content: center;

  min-height: 20px;

  padding:
    0.25rem
    0.75rem;

  border-radius: var(--radius-pill);

  font-size: 0.61rem;
  font-weight: var(--weight-semibold);

  line-height: 1;

  letter-spacing: 0.035em;

  text-transform: uppercase;

  white-space: nowrap;
}

.badge--default {
  color: var(--color-navy-900);

  background:
    rgb(7 84 72 / 7%);
}

.badge--inverse {
  color: var(--color-white);

  background:
    rgb(255 255 255 / 16%);
}
</style>
