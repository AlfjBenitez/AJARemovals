<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'

import { heroTrustItems } from '~/data/trust'
</script>

<template>
  <section class="home-hero">
    <div
      class="home-hero__visual"
      role="img"
      aria-label="Professional AJA cleaner working in a modern home"
    />

    <PageContainer class="home-hero__container">
      <div class="home-hero__copy">
        <AppBadge>
          Professional cleaning across the UK
        </AppBadge>

        <h1 class="home-hero__title">
          <span>
            A cleaner home.
          </span>

          <span class="home-hero__title-accent">
            A simpler move.
          </span>
        </h1>

        <p class="home-hero__description">
          Reliable professional cleaning for homes,
          landlords and businesses across the UK.
        </p>

        <div class="home-hero__actions">
          <AppButton
            to="/book"
            size="lg"
          >
            Book a Clean

            <ArrowRight
              :size="17"
              :stroke-width="2"
            />
          </AppButton>

          <AppButton
            to="/quote"
            variant="outline"
            size="lg"
          >
            Get a Quote
          </AppButton>
        </div>
      </div>

      <div class="home-hero__trust">
        <TrustItem
          v-for="item in heroTrustItems"
          :key="item.title"
          v-bind="item"
        />
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.home-hero {
  position: relative;

  width: 100%;

  height:
    clamp(
      424px,
      41.4vw,
      590px
    );

  overflow: hidden;

  background: var(--color-white);
}

/* ---------------------------------
   Photography
---------------------------------- */

.home-hero__visual {
  position: absolute;

  inset:
    0
    0
    0
    auto;

  width: 48%;

  background-color: #edf1ef;

  background-image:
    url('/images/home/hero-cleaner.png');

  background-position:
    center top;

  background-repeat: no-repeat;
  background-size: cover;
}

/* ---------------------------------
   Container
---------------------------------- */

.home-hero__container {
  position: relative;

  z-index: 2;

  height: 100%;

  padding-top:
    clamp(
      3rem,
      4.8vw,
      4.4rem
    );

  padding-bottom:
    clamp(
      1.85rem,
      2.5vw,
      2.5rem
    );

  pointer-events: none;
}

.home-hero__copy,
.home-hero__trust {
  pointer-events: auto;
}

/* ---------------------------------
   Copy
---------------------------------- */

.home-hero__copy {
  display: flex;

  flex-direction: column;
  align-items: flex-start;

  width: 49%;

  max-width: 640px;
}

/* ---------------------------------
   Heading
---------------------------------- */

.home-hero__title {
  display: flex;

  flex-direction: column;

  margin-top:
    clamp(
      1.1rem,
      1.55vw,
      1.4rem
    );

  color: var(--color-navy-950);

  font-size:
    clamp(
      3.35rem,
      5.15vw,
      4.9rem
    );

  font-weight: var(--weight-semibold);

  line-height: 0.985;

  letter-spacing: -0.058em;
}

.home-hero__title span {
  display: block;

  white-space: nowrap;
}

.home-hero__title-accent {
  margin-top: 0.12em;

  color: var(--color-green-500);
}

/* ---------------------------------
   Description
---------------------------------- */

.home-hero__description {
  max-width: 465px;

  margin-top:
    clamp(
      0.9rem,
      1.25vw,
      1.15rem
    );

  color: var(--color-neutral-800);

  font-size:
    clamp(
      1rem,
      1.2vw,
      1.16rem
    );

  line-height: 1.5;
}

/* ---------------------------------
   Actions
---------------------------------- */

.home-hero__actions {
  display: flex;

  flex-wrap: wrap;

  gap: 1rem;

  margin-top:
    clamp(
      1.45rem,
      1.9vw,
      1.85rem
    );
}

.home-hero__actions :deep(.button) {
  min-height: 48px;
}

/* ---------------------------------
   Trust
---------------------------------- */

.home-hero__trust {
  position: absolute;

  bottom:
    clamp(
      1.9rem,
      2.45vw,
      2.5rem
    );

  left: var(--page-padding);

  display: grid;

  grid-template-columns:
    repeat(
      3,
      max-content
    );

  column-gap:
    clamp(
      2.6rem,
      3.8vw,
      4rem
    );
}

/* ---------------------------------
   Reference desktop
---------------------------------- */

@media (max-width: 1200px) and (min-width: 901px) {
  .home-hero {
    height: 424px;
  }

  .home-hero__visual {
    width: 48%;
  }

  .home-hero__container {
    padding-top: 3rem;
    padding-bottom: 1.9rem;
  }

  .home-hero__copy {
    max-width: 480px;
  }

  .home-hero__title {
    font-size: 3.35rem;
  }

  .home-hero__trust {
    column-gap: 2.5rem;
  }
}

/* ---------------------------------
   Tablet
---------------------------------- */

@media (max-width: 900px) {
  .home-hero {
    display: flex;

    flex-direction: column;

    height: auto;

    overflow: visible;
  }

  .home-hero__container {
    order: 1;

    height: auto;

    padding-top: 3rem;
    padding-bottom: 2.5rem;
  }

  .home-hero__copy {
    width: 100%;

    max-width: 600px;
  }

  .home-hero__title {
    font-size:
      clamp(
        3rem,
        8vw,
        4rem
      );
  }

  .home-hero__visual {
    position: relative;

    order: 2;

    width: 100%;
    height: 430px;

    background-position: center 20%;
  }

  .home-hero__trust {
    position: static;

    grid-template-columns:
      repeat(
        2,
        minmax(0, 1fr)
      );

    width: 100%;

    margin-top: 3rem;

    gap: 1.5rem 2rem;
  }
}

/* ---------------------------------
   Mobile
---------------------------------- */

@media (max-width: 600px) {
  .home-hero__container {
    padding-top: 2.5rem;
    padding-bottom: 2.25rem;
  }

  .home-hero__title {
    margin-top: 1rem;

    font-size:
      clamp(
        2.55rem,
        12vw,
        3.35rem
      );
  }

  .home-hero__title span {
    white-space: normal;
  }

  .home-hero__description {
    font-size: 1rem;
  }

  .home-hero__actions {
    width: 100%;
  }

  .home-hero__actions :deep(.button) {
    flex: 1 1 auto;
  }

  .home-hero__visual {
    height: 350px;
  }

  .home-hero__trust {
    grid-template-columns:
      repeat(
        2,
        minmax(0, 1fr)
      );

    gap: 1.4rem 1rem;
  }
}

@media (max-width: 420px) {
  .home-hero__actions {
    flex-direction: column;
  }

  .home-hero__actions :deep(.button) {
    width: 100%;
  }

  .home-hero__trust {
    grid-template-columns: 1fr;
  }
}
</style>
