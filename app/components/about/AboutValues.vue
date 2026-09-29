<script setup lang="ts">
import { aboutValues } from '~/data/about'
</script>

<template>
  <section
    class="about-values"
    aria-labelledby="about-values-title"
  >
    <PageContainer class="about-values__layout">
      <div class="about-values__header">
        <AppBadge>
          Our Values
        </AppBadge>

        <h2
          id="about-values-title"
          class="about-values__title"
        >
          The principles behind every clean.
        </h2>
      </div>

      <div class="about-values__grid">
        <article
          v-for="value in aboutValues"
          :key="value.title"
          class="value-card"
        >
          <span class="value-card__icon">
            <AboutGlyph
              :name="value.icon"
              :size="22"
            />
          </span>

          <h3 class="value-card__title">
            {{ value.title }}
          </h3>

          <p class="value-card__description">
            {{ value.description }}
          </p>
        </article>
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.about-values {
  padding-block:
    clamp(
      1.25rem,
      2vw,
      2rem
    );

  background: var(--color-white);
}

.about-values__layout {
  display: grid;

  grid-template-columns:
    minmax(220px, 320px)
    minmax(0, 1fr);

  align-items: center;

  gap:
    clamp(
      1.5rem,
      3vw,
      2.75rem
    );
}

.about-values__header {
  display: flex;

  flex-direction: column;
  align-items: flex-start;
}

.about-values__title {
  margin-top: 0.65rem;

  color: var(--color-navy-950);

  font-size:
    clamp(
      1.9rem,
      2.6vw,
      2.45rem
    );

  font-weight: var(--weight-semibold);

  line-height: 1.08;

  letter-spacing: -0.045em;
}

.about-values__grid {
  display: grid;

  grid-template-columns:
    repeat(
      4,
      minmax(0, 1fr)
    );

  gap:
    clamp(
      0.65rem,
      1vw,
      0.85rem
    );
}

.value-card {
  display: flex;

  flex-direction: column;
  align-items: flex-start;

  min-width: 0;

  min-height: 100%;

  padding:
    1.05rem
    0.9rem
    1.1rem;

  background: var(--color-white);

  border:
    1px solid
    rgb(7 27 44 / 8%);

  border-radius: 16px;
}

.value-card__icon {
  display: grid;

  place-items: center;

  margin-bottom: 0.7rem;

  color: var(--color-green-800);
}

.value-card__title {
  color: var(--color-navy-950);

  font-size: 0.95rem;

  font-weight: var(--weight-semibold);

  line-height: 1.2;

  letter-spacing: -0.03em;
}

.value-card__description {
  margin-top: 0.3rem;

  color: var(--color-neutral-600);

  font-size: 0.78rem;

  line-height: 1.4;
}

@media (max-width: 1000px) {
  .about-values__layout {
    grid-template-columns: 1fr;

    align-items: start;
  }

  .about-values__title {
    max-width: 12ch;
  }
}

@media (max-width: 720px) {
  .about-values__grid {
    grid-template-columns:
      repeat(
        2,
        minmax(0, 1fr)
      );
  }
}

@media (max-width: 480px) {
  .about-values__grid {
    grid-template-columns: 1fr;
  }
}
</style>
