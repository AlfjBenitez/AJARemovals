<script setup lang="ts">
withDefaults(
  defineProps<{
    as?: string
    padded?: boolean
  }>(),
  {
    as: 'section',
    padded: true,
  },
)
</script>

<template>
  <component
    :is="as"
    class="section-shell"
    :class="{
      'section-shell--padded': padded,
    }"
  >
    <slot />
  </component>
</template>

<style scoped>
.section-shell--padded {
  padding-block: var(--section-space);
}
</style>
