<script setup lang="ts">
import { Quote } from '@lucide/vue'

import {
  aboutHeroPoints,
  aboutImages,
} from '~/data/about'
</script>

<template>
  <section class="about-hero">
    <div class="about-hero__visual">
      <figure class="quote-card">
        <Quote
          class="quote-card__mark"
          :size="22"
          :stroke-width="1.75"
          aria-hidden="true"
        />

        <blockquote class="quote-card__text">
          Our goal is simple — cleaner, healthier
          spaces and happier lives.
        </blockquote>

        <figcaption class="quote-card__by">
          The AJA Team
        </figcaption>
      </figure>
    </div>

    <PageContainer class="about-hero__container">
      <div class="about-hero__copy">
        <AppBadge>
          About AJA
        </AppBadge>

        <h1 class="about-hero__title">
          <span>Cleaning with care,</span>

          <span class="about-hero__title-accent">
            built on trust.
          </span>
        </h1>

        <p class="about-hero__description">
          AJA Removals is a UK-based cleaning company
          helping homeowners, landlords and businesses
          keep their spaces clean, healthy and welcoming.
        </p>

        <ul class="about-hero__points">
          <li
            v-for="point in aboutHeroPoints"
            :key="point.title"
          >
            <span class="about-hero__icon">
              <AboutGlyph
                :name="point.icon"
                :size="22"
              />
            </span>

            <span>{{ point.title }}</span>
          </li>
        </ul>
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.about-hero {
  position: relative;

  overflow: hidden;

  background: var(--color-white);
}

.about-hero__visual {
  position: absolute;

  inset:
    0
    0
    0
    auto;

  width: 46%;

  background-color: #e4ece8;

  background-image:
    url('/images/about/about-hero-cleaner-kitchen-counter.png');

  background-position: center top;

  background-repeat: no-repeat;
  background-size: cover;
}

.about-hero__container {
  position: relative;

  z-index: 2;

  display: flex;

  align-items: center;

  min-height:
    clamp(
      440px,
      34vw,
      520px
    );

  padding-top:
    clamp(
      2.5rem,
      3.4vw,
      3.4rem
    );

  padding-bottom:
    clamp(
      2.25rem,
      3vw,
      3rem
    );
}

.about-hero__copy {
  width: min(620px, 50%);
}

.about-hero__title {
  display: flex;

  flex-direction: column;

  margin-top:
    clamp(
      0.85rem,
      1.2vw,
      1.05rem
    );

  color: var(--color-navy-950);

  font-size:
    clamp(
      2.35rem,
      3.2vw,
      3.35rem
    );

  font-weight: var(--weight-semibold);

  line-height: 1.02;

  letter-spacing: -0.05em;
}

.about-hero__title span {
  display: block;
}

.about-hero__title-accent {
  color: var(--color-green-700);
}

.about-hero__description {
  max-width: 500px;

  margin-top:
    clamp(
      0.9rem,
      1.2vw,
      1.1rem
    );

  color: var(--color-neutral-800);

  font-size:
    clamp(
      0.98rem,
      1.15vw,
      1.05rem
    );

  line-height: 1.55;
}

.about-hero__points {
  display: grid;

  grid-template-columns:
    repeat(
      4,
      max-content
    );

  gap:
    1rem
    clamp(
      0.85rem,
      1.4vw,
      1.5rem
    );

  margin-top:
    clamp(
      1.5rem,
      2.1vw,
      2rem
    );
}

.about-hero__points li {
  display: flex;

  align-items: flex-start;

  gap: 0.55rem;

  max-width: 8.6rem;

  color: var(--color-navy-950);

  font-size: 0.78rem;
  font-weight: var(--weight-semibold);

  line-height: 1.3;
}

.about-hero__icon {
  display: grid;

  place-items: center;

  flex: 0 0 auto;

  color: var(--color-green-700);
}

.quote-card {
  position: absolute;

  top: 14%;
  right:
    clamp(
      1rem,
      2vw,
      1.75rem
    );

  width: min(230px, calc(100% - 2rem));

  margin: 0;

  padding:
    1rem
    1.05rem
    0.95rem;

  background: var(--color-white);

  border-radius: var(--radius-lg);

  box-shadow: var(--shadow-md);
}

.quote-card__mark {
  color: var(--color-green-700);
}

.quote-card__text {
  margin: 0.45rem 0 0;

  color: var(--color-navy-950);

  font-size: 0.92rem;
  font-weight: var(--weight-semibold);

  line-height: 1.35;

  letter-spacing: -0.03em;
}

.quote-card__by {
  margin-top: 0.55rem;

  color: var(--color-neutral-600);

  font-size: 0.75rem;
  font-weight: var(--weight-medium);
}

@media (min-width: 1100px) {
  .about-hero__title span {
    white-space: nowrap;
  }
}

@media (max-width: 1280px) {
  .about-hero__copy {
    width: min(480px, 50%);
  }

  .about-hero__visual {
    width: 44%;

    background-size: auto 128%;
    background-position: center 16%;
  }

  .about-hero__points {
    grid-template-columns:
      repeat(
        2,
        max-content
      );
  }
}

@media (max-width: 900px) {
  .about-hero {
    display: flex;

    flex-direction: column;

    overflow: visible;
  }

  .about-hero__container {
    order: 1;

    display: block;

    min-height: 0;
  }

  .about-hero__copy {
    width: 100%;

    max-width: 640px;
  }

  .about-hero__visual {
    position: relative;

    order: 2;

    width: 100%;
    height: 420px;

    background-size: cover;
    background-position: center 18%;
  }
}

@media (max-width: 600px) {
  .about-hero__container {
    padding-top: 2.5rem;
    padding-bottom: 2rem;
  }

  .about-hero__title {
    font-size:
      clamp(
        2.15rem,
        9vw,
        2.7rem
      );
  }

  .about-hero__title span {
    white-space: normal;
  }

  .about-hero__points {
    grid-template-columns:
      repeat(
        2,
        minmax(0, 1fr)
      );
  }

  .about-hero__points li {
    max-width: none;
  }

  .about-hero__visual {
    height: 440px;

    background-size: auto 132%;
    background-position: center 6%;
  }

  .quote-card {
    top: auto;
    right: 1rem;
    bottom: 1.35rem;

    max-width: min(220px, calc(100% - 6.5rem));
  }
}
</style>
