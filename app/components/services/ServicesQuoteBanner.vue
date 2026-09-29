<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'

import {
  servicesQuoteImage,
} from '~/data/servicesPage'
</script>

<template>
  <section
    class="services-quote"
    aria-labelledby="services-quote-title"
  >
    <PageContainer>
      <div class="services-quote__layout">
        <div class="services-quote__copy">
          <h2
            id="services-quote-title"
            class="services-quote__title"
          >
            Ready for a cleaner, fresher space?
          </h2>

          <p class="services-quote__description">
            Get a personalised quote in minutes. No hidden fees.
          </p>
        </div>

        <AppButton
          to="/quote"
          variant="light"
          size="md"
          class="services-quote__cta"
        >
          Get a Quote

          <ArrowRight
            :size="16"
            :stroke-width="2"
          />
        </AppButton>

        <img
          :src="servicesQuoteImage.src"
          :alt="servicesQuoteImage.alt"
          class="services-quote__image"
        >
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.services-quote {
  background: var(--color-green-900);
}

.services-quote__layout {
  display: grid;

  grid-template-columns:
    minmax(0, 1fr)
    auto
    minmax(220px, 380px);

  align-items: center;

  gap:
    clamp(
      1.25rem,
      2.5vw,
      2.5rem
    );

  padding-block:
    clamp(
      1.15rem,
      1.8vw,
      1.45rem
    );
}

.services-quote__title {
  color: var(--color-white);

  font-size:
    clamp(
      1.5rem,
      2.1vw,
      1.9rem
    );

  font-weight: var(--weight-semibold);

  line-height: 1.15;

  letter-spacing: -0.04em;
}

.services-quote__description {
  max-width: 440px;

  margin-top: 0.35rem;

  color: rgb(255 255 255 / 86%);

  font-size:
    clamp(
      0.9rem,
      1.05vw,
      0.98rem
    );

  line-height: 1.45;
}

.services-quote__cta {
  white-space: nowrap;
}

.services-quote__image {
  width: 100%;
  height: 118px;

  object-fit: cover;
  object-position: center;

  border-radius: 10px;
}

@media (max-width: 800px) {
  .services-quote__layout {
    grid-template-columns: 1fr;

    justify-items: start;

    gap: 1.15rem;

    padding-block: 1.5rem;
  }

  .services-quote__image {
    height: 180px;
  }
}
</style>
