<script setup lang="ts">
import { Sparkles } from '@lucide/vue'

import {
  servicesHeroTrustItems,
} from '~/data/trust'
</script>

<template>
  <section class="services-hero">
    <div
      class="services-hero__visual"
      aria-hidden="true"
    />

    <PageContainer class="services-hero__container">
      <div class="services-hero__copy">
        <AppBadge>
          Our Services
        </AppBadge>

        <h1 class="services-hero__title">
          <span>
            Professional cleaning
          </span>

          <span class="services-hero__title-accent">
            for every space
          </span>
        </h1>

        <p class="services-hero__description">
          From regular home cleaning to end of tenancy
          and commercial services, we provide reliable,
          high-quality cleaning across the UK.
        </p>

        <div class="services-hero__trust">
          <TrustItem
            v-for="item in servicesHeroTrustItems"
            :key="item.title"
            v-bind="item"
          />
        </div>
      </div>
    </PageContainer>

    <div class="quality-card">
      <div class="quality-card__icon">
        <Sparkles
          :size="18"
          :stroke-width="1.8"
        />
      </div>

      <div class="quality-card__copy">
        <p class="quality-card__title">
          Quality cleaning
        </p>

        <p class="quality-card__accent">
          Trusted results
        </p>

        <p class="quality-card__meta">
          Homes · Tenancies
          <br>
          Offices · Move-In/Out
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services-hero {
  position: relative;

  overflow: hidden;

  background: var(--color-green-50);
}

/* ---------------------------------
   Photography
---------------------------------- */

.services-hero__visual {
  position: absolute;

  inset:
    0
    0
    0
    auto;

  width: 46%;

  background-color: #e4ece8;

  background-image:
    url('/images/services/services-hero-professional-cleaner.png');

  background-position: center top;

  background-repeat: no-repeat;
  background-size: cover;
}

/* ---------------------------------
   Container
---------------------------------- */

.services-hero__container {
  position: relative;

  z-index: 2;

  display: flex;

  align-items: center;

  min-height:
    clamp(
      440px,
      34vw,
      500px
    );

  padding-top:
    clamp(
      2.5rem,
      3.4vw,
      3.25rem
    );

  padding-bottom:
    clamp(
      2.25rem,
      3vw,
      2.75rem
    );
}

.services-hero__copy {
  width: min(620px, 50%);
}

/* ---------------------------------
   Heading
---------------------------------- */

.services-hero__title {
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
      3.15vw,
      3.25rem
    );

  font-weight: var(--weight-semibold);

  line-height: 1.02;

  letter-spacing: -0.05em;
}

.services-hero__title span {
  display: block;
}

.services-hero__title-accent {
  color: var(--color-green-700);
}

/* ---------------------------------
   Description
---------------------------------- */

.services-hero__description {
  max-width: 520px;

  margin-top:
    clamp(
      0.85rem,
      1.2vw,
      1.05rem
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

/* ---------------------------------
   Trust
---------------------------------- */

.services-hero__trust {
  display: grid;

  grid-template-columns:
    repeat(
      4,
      max-content
    );

  gap:
    0.95rem
    clamp(
      0.85rem,
      1.3vw,
      1.35rem
    );

  margin-top:
    clamp(
      1.45rem,
      2vw,
      1.9rem
    );
}

/* ---------------------------------
   Quality card
---------------------------------- */

.quality-card {
  position: absolute;

  z-index: 3;

  right:
    clamp(
      1rem,
      2vw,
      1.75rem
    );

  bottom:
    clamp(
      1.15rem,
      2.2vw,
      1.85rem
    );

  display: flex;

  align-items: flex-start;

  gap: 0.75rem;

  width: min(230px, calc(100% - 2rem));

  padding:
    0.85rem
    0.95rem;

  background: var(--color-white);

  border-radius: var(--radius-lg);

  box-shadow: var(--shadow-md);
}

.quality-card__icon {
  display: grid;

  place-items: center;

  width: 36px;
  height: 36px;

  flex: 0 0 auto;

  color: var(--color-green-700);

  background: var(--color-green-100);

  border-radius: 10px;
}

.quality-card__title,
.quality-card__accent {
  font-size: 0.92rem;

  font-weight: var(--weight-semibold);

  line-height: 1.2;

  letter-spacing: -0.03em;
}

.quality-card__title {
  color: var(--color-navy-950);
}

.quality-card__accent {
  color: var(--color-green-700);
}

.quality-card__meta {
  margin-top: 0.35rem;

  color: var(--color-neutral-600);

  font-size: 0.68rem;

  line-height: 1.45;
}

/* ---------------------------------
   Reference desktop
---------------------------------- */

@media (min-width: 1100px) {
  .services-hero__title span {
    white-space: nowrap;
  }
}

@media (max-width: 1280px) {
  .services-hero__copy {
    width: min(480px, 50%);
  }

  .services-hero__visual {
    width: 44%;

    background-size: auto 128%;
    background-position: center 16%;
  }

  .services-hero__trust {
    grid-template-columns:
      repeat(
        2,
        max-content
      );
  }
}

/* ---------------------------------
   Tablet
---------------------------------- */

@media (max-width: 900px) {
  .services-hero {
    display: flex;

    flex-direction: column;

    min-height: 0;

    overflow: visible;
  }

  .services-hero__container {
    order: 1;

    display: block;

    min-height: 0;
  }

  .services-hero__copy {
    width: 100%;

    max-width: 640px;
  }

  .services-hero__title {
    font-size:
      clamp(
        2.4rem,
        6vw,
        3.1rem
      );
  }

  .services-hero__visual {
    position: relative;

    order: 2;

    width: 100%;
    height: 420px;

    background-size: cover;
    background-position: center 18%;
  }

  .quality-card {
    right: 1rem;
    bottom: 1rem;
  }
}

/* ---------------------------------
   Mobile
---------------------------------- */

@media (max-width: 600px) {
  .services-hero__container {
    padding-top: 2.5rem;
    padding-bottom: 2rem;
  }

  .services-hero__title {
    font-size:
      clamp(
        2.15rem,
        9vw,
        2.6rem
      );
  }

  .services-hero__title span {
    white-space: normal;
  }

  .services-hero__trust {
    grid-template-columns:
      repeat(
        2,
        minmax(0, 1fr)
      );

    gap: 1rem;
  }

  .services-hero__trust :deep(.trust-item__title),
  .services-hero__trust :deep(.trust-item__description) {
    white-space: normal;
  }

  .services-hero__visual {
    height: 400px;

    background-size: cover;
    background-position: center 20%;
  }

  .quality-card {
    bottom: 1.15rem;

    max-width: min(210px, calc(100% - 6.5rem));
  }
}
</style>
