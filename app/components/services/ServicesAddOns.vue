<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'

import { addOns } from '~/data/addOns'
</script>

<template>
  <section
    id="add-ons"
    class="services-addons"
    aria-labelledby="services-addons-title"
  >
    <PageContainer>
      <div class="services-addons__header">
        <div class="services-addons__heading">
          <AppBadge>
            Popular Add-ons
          </AppBadge>

          <h2
            id="services-addons-title"
            class="services-addons__title"
          >
            Extra services to make life easier
          </h2>

          <p class="services-addons__description">
            Add these to any booking to customise your clean.
          </p>
        </div>

        <AppButton
          to="/book"
          variant="outline"
          size="md"
          class="services-addons__cta"
        >
          View all add-ons

          <ArrowRight
            :size="16"
            :stroke-width="2"
          />
        </AppButton>
      </div>

      <div class="services-addons__list">
        <AddOnItem
          v-for="item in addOns"
          :key="item.title"
          v-bind="item"
        />
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.services-addons {
  padding-block:
    clamp(
      2.5rem,
      4vw,
      3.75rem
    );

  background: var(--color-white);
}

.services-addons__header {
  display: flex;

  justify-content: space-between;
  align-items: flex-end;

  gap: 2rem;

  margin-bottom:
    clamp(
      1.15rem,
      1.8vw,
      1.6rem
    );
}

.services-addons__heading {
  display: flex;

  flex-direction: column;
  align-items: flex-start;
}

.services-addons__title {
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

.services-addons__description {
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

.services-addons__cta {
  flex: 0 0 auto;

  min-height: 42px;

  margin-bottom: 0.15rem;

  padding-inline: 1.15rem;

  white-space: nowrap;
}

.services-addons__list {
  display: grid;

  grid-template-columns:
    repeat(
      6,
      minmax(0, 1fr)
    );

  overflow: hidden;

  background: var(--color-white);

  border:
    1px solid
    var(--color-border);

  border-radius: var(--radius-lg);
}

.services-addons__list :deep(.add-on-item) {
  border-inline-start:
    1px solid
    var(--color-border);
}

.services-addons__list :deep(.add-on-item:first-child) {
  border-inline-start: 0;
}

@media (max-width: 1100px) {
  .services-addons__list {
    grid-template-columns:
      repeat(
        3,
        minmax(0, 1fr)
      );
  }

  .services-addons__list :deep(.add-on-item) {
    border-inline-start:
      1px solid
      var(--color-border);

    border-top: 0;
  }

  .services-addons__list :deep(.add-on-item:nth-child(3n + 1)) {
    border-inline-start: 0;
  }

  .services-addons__list :deep(.add-on-item:nth-child(n + 4)) {
    border-top:
      1px solid
      var(--color-border);
  }
}

@media (max-width: 700px) {
  .services-addons__header {
    flex-direction: column;

    align-items: flex-start;

    gap: 1.25rem;
  }

  .services-addons__cta {
    margin: 0;
  }

  .services-addons__list {
    grid-template-columns:
      repeat(
        2,
        minmax(0, 1fr)
      );
  }

  .services-addons__list :deep(.add-on-item) {
    border-inline-start:
      1px solid
      var(--color-border);

    border-top: 0;
  }

  .services-addons__list :deep(.add-on-item:nth-child(2n + 1)) {
    border-inline-start: 0;
  }

  .services-addons__list :deep(.add-on-item:nth-child(n + 3)) {
    border-top:
      1px solid
      var(--color-border);
  }
}

@media (max-width: 460px) {
  .services-addons__list {
    grid-template-columns: 1fr;
  }

  .services-addons__list :deep(.add-on-item) {
    border-inline-start: 0;
    border-top:
      1px solid
      var(--color-border);
  }

  .services-addons__list :deep(.add-on-item:first-child) {
    border-top: 0;
  }
}
</style>
