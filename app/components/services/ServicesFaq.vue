<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'

import { serviceFaqs } from '~/data/faqs'
</script>

<template>
  <section
    id="faq"
    class="services-faq"
    aria-labelledby="services-faq-title"
  >
    <PageContainer>
      <div class="services-faq__header">
        <div class="services-faq__heading">
          <AppBadge>
            FAQ
          </AppBadge>

          <h2
            id="services-faq-title"
            class="services-faq__title"
          >
            Frequently asked questions
          </h2>

          <p class="services-faq__description">
            Quick answers to common questions about our services.
          </p>
        </div>

        <AppButton
          to="/contact"
          variant="outline"
          size="md"
          class="services-faq__cta"
        >
          View all FAQs

          <ArrowRight
            :size="16"
            :stroke-width="2"
          />
        </AppButton>
      </div>

      <div class="services-faq__list">
        <FaqItem
          v-for="item in serviceFaqs"
          :key="item.question"
          v-bind="item"
        />
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.services-faq {
  padding-block:
    clamp(
      2.5rem,
      4vw,
      4.25rem
    );

  background: var(--color-white);
}

.services-faq__header {
  display: flex;

  justify-content: space-between;
  align-items: flex-end;

  gap: 2rem;
}

.services-faq__heading {
  display: flex;

  flex-direction: column;
  align-items: flex-start;
}

.services-faq__title {
  margin-top: 0.45rem;

  color: var(--color-navy-950);

  font-size:
    clamp(
      1.85rem,
      2.8vw,
      2.45rem
    );

  font-weight: var(--weight-semibold);

  line-height: 1.05;

  letter-spacing: -0.045em;
}

.services-faq__description {
  margin-top: 0.4rem;

  color: var(--color-neutral-600);

  font-size:
    clamp(
      0.9rem,
      1.05vw,
      0.98rem
    );

  line-height: 1.45;
}

.services-faq__cta {
  flex: 0 0 auto;

  min-height: 42px;

  margin-bottom: 0.15rem;

  padding-inline: 1.15rem;

  white-space: nowrap;
}

.services-faq__list {
  display: grid;

  grid-template-columns:
    repeat(
      2,
      minmax(0, 1fr)
    );

  grid-template-rows:
    repeat(
      3,
      auto
    );

  grid-auto-flow: column;

  align-items: start;

  gap:
    0.75rem
    1.25rem;

  margin-top:
    clamp(
      1.25rem,
      2vw,
      1.75rem
    );
}

@media (max-width: 800px) {
  .services-faq__header {
    flex-direction: column;

    align-items: flex-start;

    gap: 1.25rem;
  }

  .services-faq__cta {
    margin: 0;
  }

  .services-faq__list {
    grid-template-columns: 1fr;

    grid-template-rows: none;

    grid-auto-flow: row;
  }
}
</style>
