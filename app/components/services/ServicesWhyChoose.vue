<script setup lang="ts">
import {
  serviceBenefits,
  serviceStats,
} from '~/data/servicesPage'
</script>

<template>
  <section
    class="services-why"
    aria-labelledby="services-why-title"
  >
    <PageContainer class="services-why__layout">
      <div class="services-why__copy">
        <AppBadge>
          Why Choose AJA
        </AppBadge>

        <h2
          id="services-why-title"
          class="services-why__title"
        >
          More than just a clean.
        </h2>

        <p class="services-why__description">
          We combine professional standards with a personal
          approach, giving you peace of mind every time.
        </p>

        <div class="services-why__stats">
          <div
            v-for="stat in serviceStats"
            :key="stat.label"
            class="services-why__stat"
          >
            <strong>{{ stat.value }}</strong>
            <span>{{ stat.label }}</span>
          </div>
        </div>
      </div>

      <div class="services-why__benefits">
        <BenefitCard
          v-for="benefit in serviceBenefits"
          :key="benefit.title"
          v-bind="benefit"
        />
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.services-why {
  background: var(--color-green-100);
}

.services-why__layout {
  display: grid;

  grid-template-columns:
    minmax(260px, 0.85fr)
    minmax(0, 1.4fr);

  align-items: center;

  gap:
    clamp(
      2rem,
      4vw,
      4rem
    );

  padding-block:
    clamp(
      2.5rem,
      4vw,
      3.75rem
    );
}

.services-why__copy {
  display: flex;

  flex-direction: column;
  align-items: flex-start;

  max-width: 460px;
}

.services-why__title {
  margin-top: 0.7rem;

  color: var(--color-navy-950);

  font-size:
    clamp(
      2rem,
      3vw,
      2.75rem
    );

  font-weight: var(--weight-semibold);

  line-height: 1.05;

  letter-spacing: -0.045em;
}

.services-why__description {
  max-width: 420px;

  margin-top: 0.75rem;

  color: var(--color-neutral-700);

  font-size:
    clamp(
      0.9rem,
      1.05vw,
      0.98rem
    );

  line-height: 1.55;
}

.services-why__stats {
  display: flex;

  flex-wrap: wrap;

  gap:
    1.15rem
    2rem;

  margin-top:
    clamp(
      1.35rem,
      2vw,
      1.75rem
    );
}

.services-why__stat strong {
  display: block;

  color: var(--color-navy-950);

  font-size:
    clamp(
      1.65rem,
      2vw,
      2rem
    );

  font-weight: var(--weight-semibold);

  line-height: 1;

  letter-spacing: -0.04em;
}

.services-why__stat span {
  display: block;

  margin-top: 0.3rem;

  color: var(--color-neutral-600);

  font-size: 0.78rem;

  line-height: 1.3;
}

.services-why__benefits {
  display: grid;

  grid-template-columns:
    repeat(
      4,
      minmax(0, 1fr)
    );

  gap: 0.85rem;
}

@media (max-width: 1100px) {
  .services-why__benefits {
    grid-template-columns:
      repeat(
        2,
        minmax(0, 1fr)
      );
  }
}

@media (max-width: 900px) {
  .services-why__layout {
    grid-template-columns: 1fr;

    gap: 2rem;
  }

  .services-why__copy {
    max-width: 560px;
  }
}

@media (max-width: 460px) {
  .services-why__benefits {
    grid-template-columns: 1fr;
  }
}
</style>
