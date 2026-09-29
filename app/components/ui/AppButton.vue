<script setup lang="ts">
withDefaults(
  defineProps<{
    to?: string
    href?: string
    variant?: 'primary' | 'outline' | 'ghost' | 'light' | 'outline-light'
    size?: 'sm' | 'md' | 'lg'
    type?: 'button' | 'submit' | 'reset'
  }>(),
  {
    variant: 'primary',
    size: 'md',
    type: 'button',
  },
)
</script>

<template>
  <NuxtLink
    v-if="to"
    :to="to"
    class="button"
    :class="[
      `button--${variant}`,
      `button--${size}`,
    ]"
  >
    <slot />
  </NuxtLink>

  <a
    v-else-if="href"
    :href="href"
    class="button"
    :class="[
      `button--${variant}`,
      `button--${size}`,
    ]"
  >
    <slot />
  </a>

  <button
    v-else
    :type="type"
    class="button"
    :class="[
      `button--${variant}`,
      `button--${size}`,
    ]"
  >
    <slot />
  </button>
</template>

<style scoped>
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);

  border: 1px solid transparent;
  border-radius: var(--radius-md);

  font-weight: var(--weight-semibold);
  line-height: 1;

  cursor: pointer;

  transition:
    background-color var(--transition-fast),
    border-color var(--transition-fast),
    color var(--transition-fast),
    transform var(--transition-fast);
}

.button:hover {
  transform: translateY(-1px);
}

.button:active {
  transform: translateY(0);
}

/* sizes */

.button--sm {
  min-height: 2.5rem;
  padding-inline: var(--space-4);
  font-size: var(--font-size-sm);
}

.button--md {
  min-height: 3rem;
  padding-inline: var(--space-6);
  font-size: var(--font-size-sm);
}

.button--lg {
  min-height: 3.375rem;
  padding-inline: var(--space-8);
  font-size: var(--font-size-base);
}

/* variants */

.button--primary {
  color: var(--color-white);
  background: var(--color-primary);
}

.button--primary:hover {
  background: var(--color-primary-hover);
}

.button--outline {
  color: var(--color-text);
  border-color: var(--color-border);
  background: var(--color-white);
}

.button--outline:hover {
  border-color: var(--color-green-600);
}

.button--ghost {
  color: var(--color-primary);
  background: transparent;
}

.button--ghost:hover {
  background: var(--color-primary-soft);
}

.button--light {
  color: var(--color-green-900);
  background: var(--color-white);
  box-shadow: var(--shadow-sm);
}

.button--light:hover {
  background: var(--color-green-50);
}

.button--outline-light {
  color: var(--color-white);
  background: transparent;
  border-color: rgb(255 255 255 / 72%);
}

.button--outline-light:hover {
  background: rgb(255 255 255 / 12%);
  border-color: var(--color-white);
}

.button:focus-visible {
  outline: 3px solid var(--color-green-200);
  outline-offset: 3px;
}
</style>
