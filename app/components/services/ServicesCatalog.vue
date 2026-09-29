<script setup lang="ts">
import { services } from '~/data/services'
</script>

<template>
  <section
    id="services"
    class="services-catalog"
    aria-labelledby="services-catalog-title"
  >
    <PageContainer>
      <div class="services-catalog__header">
        <AppBadge>
          Our Services
        </AppBadge>

        <h2
          id="services-catalog-title"
          class="services-catalog__title"
        >
          Our cleaning services
        </h2>

        <p class="services-catalog__description">
          Professional, reliable and tailored to your needs.
          Choose a service below to learn more or get a quote.
        </p>
      </div>

      <div class="services-catalog__grid">
        <ServiceDetailCard
          v-for="service in services"
          :key="service.slug"
          :slug="service.slug"
          :title="service.title"
          :description="service.description"
          :icon="service.icon"
          :image="service.detailImage"
          :image-alt="service.detailImageAlt"
          :includes="service.includes"
        />
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.services-catalog {
  padding-block:
    clamp(
      2.75rem,
      4.2vw,
      4.25rem
    );

  background: var(--color-white);
}

.services-catalog__header {
  display: flex;

  flex-direction: column;
  align-items: flex-start;

  margin-bottom:
    clamp(
      1.35rem,
      2vw,
      1.85rem
    );
}

.services-catalog__title {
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

.services-catalog__description {
  max-width: 720px;

  margin-top: 0.45rem;

  color: var(--color-neutral-600);

  font-size:
    clamp(
      0.92rem,
      1.1vw,
      1rem
    );

  line-height: 1.5;
}

.services-catalog__grid {
  display: grid;

  grid-template-columns:
    repeat(
      3,
      minmax(0, 1fr)
    );

  gap:
    clamp(
      0.9rem,
      1.25vw,
      1.2rem
    );
}

@media (max-width: 1100px) {
  .services-catalog__grid {
    grid-template-columns:
      repeat(
        2,
        minmax(0, 1fr)
      );
  }
}

@media (max-width: 700px) {
  .services-catalog__grid {
    grid-template-columns: 1fr;
  }
}
</style>
