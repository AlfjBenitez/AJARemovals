<script setup lang="ts">
import { ChevronDown } from '@lucide/vue'

defineProps<{
  question: string
  answer: string
}>()

const open = ref(false)
const panelId = useId()
</script>

<template>
  <div
    class="faq-item"
    :class="{
      'faq-item--open': open,
    }"
  >
    <button
      class="faq-item__trigger"
      type="button"
      :aria-expanded="open"
      :aria-controls="panelId"
      @click="open = !open"
    >
      <span>{{ question }}</span>

      <span
        class="faq-item__chevron"
        aria-hidden="true"
      >
        <ChevronDown
          :size="18"
          :stroke-width="1.8"
        />
      </span>
    </button>

    <div
      v-show="open"
      :id="panelId"
      class="faq-item__panel"
    >
      <p>{{ answer }}</p>
    </div>
  </div>
</template>

<style scoped>
.faq-item {
  background: var(--color-white);

  border:
    1px solid
    var(--color-border);

  border-radius: 10px;

  overflow: hidden;

  transition:
    border-color
    var(--transition-fast);
}

.faq-item--open {
  border-color: var(--color-green-200);
}

.faq-item__trigger {
  display: flex;

  justify-content: space-between;
  align-items: center;

  gap: 1rem;

  width: 100%;

  min-height: 54px;

  padding:
    0.85rem
    1rem;

  color: var(--color-navy-950);

  font-size: 0.9rem;
  font-weight: var(--weight-medium);

  line-height: 1.35;

  text-align: left;

  background: transparent;

  cursor: pointer;

  transition:
    background-color
    var(--transition-fast);
}

.faq-item__trigger:hover {
  background: var(--color-green-50);
}

.faq-item__trigger:focus-visible {
  outline:
    3px solid
    var(--color-green-200);

  outline-offset: -3px;
}

.faq-item__chevron {
  display: grid;

  place-items: center;

  flex: 0 0 auto;

  color: var(--color-neutral-500);

  transition:
    transform
    var(--transition-fast);
}

.faq-item--open .faq-item__chevron {
  transform: rotate(180deg);
}

.faq-item__panel {
  padding:
    0
    1rem
    1rem;
}

.faq-item__panel p {
  padding-top: 0.85rem;

  color: var(--color-neutral-600);

  font-size: 0.875rem;

  line-height: 1.55;

  border-top:
    1px solid
    var(--color-neutral-100);
}
</style>
