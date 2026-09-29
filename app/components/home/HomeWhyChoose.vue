<script setup lang="ts">
import {
  whyChooseFeatures,
} from '~/data/features'
</script>

<template>
  <section class="why-choose">
    <div
      class="why-choose__image"
      role="img"
      aria-label="Bright professionally cleaned living space"
    />

    <PageContainer class="why-choose__container">
      <div class="why-choose__copy">
        <AppBadge variant="inverse">
          Why Choose AJA?
        </AppBadge>

        <h2 class="why-choose__title">
          A cleaning service
          <span>you can rely on</span>
        </h2>

        <p class="why-choose__description">
          We combine professional standards with a personal
          approach, giving you a cleaner, healthier space
          without the hassle.
        </p>
      </div>

      <div class="why-choose__features">
        <FeatureCard
          v-for="feature in whyChooseFeatures"
          :key="feature.title"
          v-bind="feature"
        />
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.why-choose {
  position: relative;

  min-height:
    clamp(
      278px,
      27.2vw,
      360px
    );

  overflow: hidden;

  background:
    linear-gradient(
      110deg,
      #064c43 0%,
      #07584d 67%,
      #0a6759 100%
    );
}

.why-choose__container {
  position: relative;

  z-index: 2;

  display: grid;

  grid-template-columns:
    minmax(280px, 33%)
    minmax(390px, 41%);

  align-items: center;

  gap:
    clamp(
      2.75rem,
      4vw,
      4.5rem
    );

  min-height: inherit;

  padding-top: 1.8rem;
  padding-bottom: 1.8rem;
}

/* ---------------------------------
   Copy
---------------------------------- */

.why-choose__copy {
  display: flex;

  flex-direction: column;
  align-items: flex-start;

  max-width: 380px;
}

.why-choose__title {
  display: flex;

  flex-direction: column;

  margin-top: 0.95rem;

  color: var(--color-white);

  font-size:
    clamp(
      2rem,
      3vw,
      2.75rem
    );

  font-weight: var(--weight-semibold);

  line-height: 1.065;

  letter-spacing: -0.045em;
}

.why-choose__title span {
  color: #b8d7d0;
}

.why-choose__description {
  max-width: 355px;

  margin-top: 0.8rem;

  color:
    rgb(255 255 255 / 88%);

  font-size:
    clamp(
      0.79rem,
      0.98vw,
      0.9rem
    );

  line-height: 1.5;
}

/* ---------------------------------
   Cards
---------------------------------- */

.why-choose__features {
  display: grid;

  grid-template-columns:
    repeat(
      2,
      minmax(0, 1fr)
    );

  gap:
    clamp(
      0.7rem,
      0.9vw,
      0.9rem
    );
}

/* ---------------------------------
   Photography
---------------------------------- */

.why-choose__image {
  position: absolute;

  z-index: 1;

  inset:
    0
    0
    0
    auto;

  width: 26%;

  background-color: #d7ded8;

  background-image:
    url('/images/home/why-choose.png');

  background-position: center;

  background-repeat: no-repeat;
  background-size: cover;
}

.why-choose__image::before {
  position: absolute;

  inset:
    0
    auto
    0
    0;

  width: 65px;

  content: '';

  background:
    linear-gradient(
      90deg,
      #07584d 0%,
      rgb(7 88 77 / 0%) 100%
    );
}

/* ---------------------------------
   Tablet
---------------------------------- */

@media (max-width: 900px) {
  .why-choose {
    overflow: visible;
  }

  .why-choose__container {
    grid-template-columns: 1fr;

    gap: 2rem;

    padding-top: 3rem;
    padding-bottom: 3rem;
  }

  .why-choose__copy {
    max-width: 540px;
  }

  .why-choose__description {
    max-width: 500px;
  }

  .why-choose__features {
    max-width: 600px;
  }

  .why-choose__image {
    position: relative;

    width: 100%;
    height: 360px;
  }

  .why-choose__image::before {
    display: none;
  }
}

@media (max-width: 560px) {
  .why-choose__features {
    grid-template-columns: 1fr;
  }

  .why-choose__title {
    font-size: 2rem;
  }

  .why-choose__image {
    height: 300px;
  }
}
</style>
