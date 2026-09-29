<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'

import {
  aboutDrives,
  aboutImages,
} from '~/data/about'
</script>

<template>
  <section
    class="about-story"
    aria-labelledby="about-story-title"
  >
    <PageContainer class="about-story__layout">
      <div class="about-story__copy">
        <AppBadge>
          Our Story
        </AppBadge>

        <h2
          id="about-story-title"
          class="about-story__title"
        >
          From a simple idea to a trusted service.
        </h2>

        <div class="about-story__body">
          <p>
            AJA Removals was founded with a clear mission
            — to provide reliable, high-quality cleaning
            services that people can trust.
          </p>

          <p>
            We saw a need for a cleaning company that
            combines professional standards with a personal,
            caring approach. Today, we work with homeowners,
            landlords, and businesses across the UK, helping
            them maintain cleaner, healthier and more
            comfortable spaces.
          </p>
        </div>

        <AppButton
          to="/services"
          size="md"
          class="about-story__cta"
        >
          Our Services

          <ArrowRight
            :size="16"
            :stroke-width="2"
          />
        </AppButton>
      </div>

      <div class="about-story__media">
        <img
          :src="aboutImages.story"
          :alt="aboutImages.storyAlt"
          class="about-story__image"
        >

        <aside class="drives-card">
          <h3 class="drives-card__title">
            What drives us
          </h3>

          <ul class="drives-card__list">
            <li
              v-for="item in aboutDrives"
              :key="item.title"
            >
              <span class="drives-card__icon">
                <AboutGlyph
                  :name="item.icon"
                  :size="18"
                />
              </span>

              <span>
                <strong>{{ item.title }}</strong>

                <span v-if="item.description">
                  {{ item.description }}
                </span>
              </span>
            </li>
          </ul>
        </aside>
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.about-story {
  background: var(--color-white);
}

.about-story__layout {
  display: grid;

  grid-template-columns:
    minmax(280px, 0.86fr)
    minmax(0, 1.14fr);

  align-items: center;

  gap:
    clamp(
      2rem,
      4vw,
      4.5rem
    );

  padding-block:
    clamp(
      2.75rem,
      4.2vw,
      4.25rem
    );
}

.about-story__copy {
  display: flex;

  flex-direction: column;
  align-items: flex-start;

  max-width: 480px;
}

.about-story__title {
  margin-top: 0.7rem;

  color: var(--color-navy-950);

  font-size:
    clamp(
      1.9rem,
      2.8vw,
      2.55rem
    );

  font-weight: var(--weight-semibold);

  line-height: 1.08;

  letter-spacing: -0.045em;
}

.about-story__body {
  display: grid;

  gap: 0.85rem;

  margin-top: 0.9rem;
}

.about-story__body p {
  color: var(--color-neutral-700);

  font-size:
    clamp(
      0.9rem,
      1.05vw,
      0.98rem
    );

  line-height: 1.6;
}

.about-story__cta {
  min-height: 44px;

  margin-top: 1.35rem;

  padding-inline: 1.15rem;
}

.about-story__media {
  position: relative;

  min-width: 0;
}

.about-story__image {
  width: 100%;

  aspect-ratio: 16 / 10.5;

  object-fit: cover;
  object-position: center;

  border-radius: var(--radius-lg);

  background: var(--color-green-50);
}

.drives-card {
  position: absolute;

  right:
    clamp(
      0.75rem,
      1.5vw,
      1.15rem
    );

  bottom:
    clamp(
      0.75rem,
      1.5vw,
      1.15rem
    );

  width: min(250px, 58%);

  padding:
    0.95rem
    1rem
    1rem;

  background: var(--color-white);

  border-radius: var(--radius-lg);

  box-shadow: var(--shadow-md);
}

.drives-card__title {
  color: var(--color-navy-950);

  font-size: 0.98rem;

  font-weight: var(--weight-semibold);

  line-height: 1.2;

  letter-spacing: -0.03em;
}

.drives-card__list {
  display: grid;

  gap: 0.7rem;

  margin-top: 0.8rem;
}

.drives-card__list li {
  display: flex;

  align-items: flex-start;

  gap: 0.55rem;

  color: var(--color-neutral-700);

  font-size: 0.75rem;

  line-height: 1.35;
}

.drives-card__list strong {
  display: block;

  color: var(--color-navy-950);

  font-size: 0.8rem;
  font-weight: var(--weight-semibold);

  line-height: 1.3;
}

.drives-card__icon {
  display: grid;

  place-items: center;

  flex: 0 0 auto;

  margin-top: 0.05rem;

  color: var(--color-green-700);
}

@media (max-width: 900px) {
  .about-story__layout {
    grid-template-columns: 1fr;

    gap: 1.75rem;
  }

  .about-story__copy {
    max-width: 640px;
  }
}

@media (max-width: 560px) {
  .drives-card {
    position: static;

    width: 100%;

    margin-top: 0.85rem;
  }
}
</style>
