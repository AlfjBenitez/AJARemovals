<script setup lang="ts">
import {
  bookingSteps,
} from '~/data/process'
</script>

<template>
  <section class="how-it-works">
    <PageContainer>
      <div class="how-it-works__header">
        <AppBadge>
          How It Works
        </AppBadge>

        <h2 class="how-it-works__title">
          Book your clean in four simple steps
        </h2>
      </div>

      <div class="how-it-works__steps">
        <ProcessStep
          v-for="(step, index) in bookingSteps"
          :key="step.number"
          :number="step.number"
          :title="step.title"
          :description="step.description"
          :last="index === bookingSteps.length - 1"
        />
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.how-it-works {
  padding:
    clamp(
      1.5rem,
      2.3vw,
      2.25rem
    )
    0
    clamp(
      1.8rem,
      2.6vw,
      2.5rem
    );

  background: var(--color-white);
}

.how-it-works__header {
  display: flex;

  flex-direction: column;
  align-items: flex-start;
}

.how-it-works__title {
  margin-top: 0.45rem;

  color: var(--color-navy-950);

  font-size:
    clamp(
      1.85rem,
      2.8vw,
      2.5rem
    );

  font-weight: var(--weight-semibold);

  line-height: 1.05;

  letter-spacing: -0.045em;
}

.how-it-works__steps {
  display: grid;

  grid-template-columns:
    repeat(
      4,
      minmax(0, 1fr)
    );

  gap:
    clamp(
      2rem,
      3.3vw,
      3.4rem
    );

  margin-top:
    clamp(
      1.35rem,
      2vw,
      1.9rem
    );
}

@media (max-width: 900px) {
  .how-it-works {
    padding:
      2.75rem
      0;
  }

  .how-it-works__steps {
    grid-template-columns:
      repeat(
        2,
        minmax(0, 1fr)
      );

    gap:
      2rem
      2.5rem;

    margin-top: 2rem;
  }
}

@media (max-width: 560px) {
  .how-it-works__steps {
    grid-template-columns: 1fr;

    gap: 1.6rem;
  }
}
</style>
