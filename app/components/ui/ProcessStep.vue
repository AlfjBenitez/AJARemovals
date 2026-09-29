<script setup lang="ts">
defineProps<{
  number: string
  title: string
  description: string
  last?: boolean
}>()
</script>

<template>
  <article class="process-step">
    <div class="process-step__number">
      {{ number }}
    </div>

    <div class="process-step__content">
      <h3 class="process-step__title">
        {{ title }}
      </h3>

      <p class="process-step__description">
        {{ description }}
      </p>
    </div>

    <div
      v-if="!last"
      class="process-step__connector"
      aria-hidden="true"
    />
  </article>
</template>

<style scoped>
.process-step {
  position: relative;

  display: grid;

  grid-template-columns:
    auto
    minmax(0, 1fr);

  align-items: start;

  gap: 0.9rem;

  min-width: 0;
}

.process-step__number {
  display: grid;

  place-items: center;

  width: 45px;
  height: 45px;

  flex: 0 0 auto;

  color: var(--color-navy-950);

  background: var(--color-green-100);

  border-radius: var(--radius-pill);

  font-size: 0.9rem;

  font-weight: var(--weight-semibold);

  line-height: 1;
}

.process-step__content {
  padding-top: 0.04rem;
}

.process-step__title {
  max-width: 11.5rem;

  color: var(--color-navy-950);

  font-size: 0.82rem;

  font-weight: var(--weight-semibold);

  line-height: 1.22;

  letter-spacing: -0.02em;
}

.process-step__description {
  max-width: 11.5rem;

  margin-top: 0.28rem;

  color: var(--color-neutral-600);

  font-size: 0.69rem;

  line-height: 1.43;
}

.process-step__connector {
  position: absolute;

  top: 22px;
  right: -1.4rem;

  width: 2.8rem;
  height: 1px;

  background:
    var(--color-neutral-300);
}

@media (max-width: 900px) {
  .process-step__connector {
    display: none;
  }

  .process-step__title,
  .process-step__description {
    max-width: none;
  }
}
</style>
