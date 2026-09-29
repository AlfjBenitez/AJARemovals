<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { services } from '~/data/services'
</script>

<template>
  <section class="home-services">
    <PageContainer>
      <div class="home-services__header">
        <div class="home-services__heading">
          <AppBadge>
            Our Services
          </AppBadge>

          <h2 class="home-services__title">
            Professional cleaning for every space
          </h2>

          <p class="home-services__description">
            From regular home cleaning to end of tenancy
            and commercial services, we’ve got you covered.
          </p>
        </div>

        <AppButton
          to="/services"
          variant="outline"
          size="md"
          class="home-services__cta"
        >
          View all services

          <ArrowRight
            :size="16"
            :stroke-width="2"
          />
        </AppButton>
      </div>
    </PageContainer>

    <div class="home-services__rail">
      <div class="home-services__grid">
        <ServiceCard
          v-for="service in services"
          :key="service.slug"
          :slug="service.slug"
          :title="service.title"
          :short-description="service.shortDescription"
          :icon="service.icon"
          :image="service.image"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-services {
  padding:
    clamp(
      1.6rem,
      2.5vw,
      2.5rem
    )
    0
    clamp(
      1.8rem,
      2.8vw,
      2.8rem
    );

  background: var(--color-white);
}

/* ---------------------------------
   Header
---------------------------------- */

.home-services__header {
  display: flex;

  justify-content: space-between;
  align-items: flex-end;

  gap: 2rem;

  margin-bottom:
    clamp(
      1.25rem,
      1.8vw,
      1.8rem
    );
}

.home-services__heading {
  display: flex;

  flex-direction: column;
  align-items: flex-start;
}

.home-services__title {
  margin-top: 0.45rem;

  color: var(--color-navy-950);

  font-size:
    clamp(
      1.9rem,
      3vw,
      2.6rem
    );

  font-weight: var(--weight-semibold);

  line-height: 1.05;

  letter-spacing: -0.045em;
}

.home-services__description {
  max-width: 780px;

  margin-top: 0.4rem;

  color: var(--color-neutral-600);

  font-size:
    clamp(
      0.9rem,
      1.1vw,
      1rem
    );

  line-height: 1.45;
}

.home-services__cta {
  flex: 0 0 auto;

  min-height: 42px;

  margin-bottom: 0.15rem;

  padding-inline: 1.2rem;

  white-space: nowrap;
}

/* ---------------------------------
   Wide card rail
---------------------------------- */

.home-services__rail {
  width: 100%;

  padding-inline:
    clamp(
      2rem,
      3.1vw,
      3rem
    );
}

.home-services__grid {
  display: grid;

  grid-template-columns:
    repeat(
      6,
      minmax(0, 1fr)
    );

  gap:
    clamp(
      0.6rem,
      0.8vw,
      0.85rem
    );
}

/* ---------------------------------
   Tablet
---------------------------------- */

@media (max-width: 900px) {
  .home-services {
    padding:
      2.75rem
      0;
  }

  .home-services__header {
    align-items: flex-start;
  }

  .home-services__rail {
    padding-inline: var(--page-padding);
  }

  .home-services__grid {
    grid-template-columns:
      repeat(
        3,
        minmax(0, 1fr)
      );

    gap: 1rem;
  }
}

@media (max-width: 700px) {
  .home-services__header {
    flex-direction: column;

    gap: 1.25rem;
  }

  .home-services__cta {
    margin: 0;
  }
}

@media (max-width: 560px) {
  .home-services__grid {
    grid-template-columns:
      repeat(
        2,
        minmax(0, 1fr)
      );

    gap: 0.8rem;
  }
}

@media (max-width: 390px) {
  .home-services__grid {
    grid-template-columns: 1fr;
  }
}
</style>
