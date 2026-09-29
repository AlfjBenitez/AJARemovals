<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
</script>

<template>
  <section
    class="about-cta"
    aria-labelledby="about-cta-title"
  >
    <div
      class="about-cta__visual"
      aria-hidden="true"
    />

    <PageContainer class="about-cta__container">
      <div class="about-cta__copy">
        <h2
          id="about-cta-title"
          class="about-cta__title"
        >
          Ready to experience the AJA difference?
        </h2>

        <p class="about-cta__description">
          Book your clean today and enjoy a fresher, healthier space.
        </p>
      </div>

      <div class="about-cta__actions">
        <AppButton
          to="/book"
          variant="light"
          size="md"
        >
          Book a Clean
        </AppButton>

        <AppButton
          to="/quote"
          variant="outline-light"
          size="md"
        >
          Get a Quote

          <ArrowRight
            :size="16"
            :stroke-width="2"
          />
        </AppButton>
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.about-cta {
  position: relative;

  overflow: hidden;

  background: var(--color-green-900);
}

.about-cta__visual {
  position: absolute;

  inset:
    0
    0
    0
    auto;

  width: 42%;

  background-color: #d7ded8;

  background-image:
    url('/images/about/about-cta-fresh-living-room.png');

  background-position: center;

  background-repeat: no-repeat;
  background-size: cover;
}

.about-cta__visual::before {
  position: absolute;

  inset: 0;

  content: '';

  background:
    linear-gradient(
      90deg,
      var(--color-green-900) 0%,
      rgb(7 84 72 / 20%) 48%,
      rgb(7 84 72 / 0%) 100%
    );
}

.about-cta__container {
  position: relative;

  z-index: 2;

  display: flex;

  justify-content: space-between;
  align-items: center;

  gap:
    clamp(
      1.25rem,
      3vw,
      3rem
    );

  min-height: 168px;

  padding-block:
    clamp(
      1.5rem,
      2.4vw,
      2rem
    );
}

.about-cta__copy {
  max-width: 560px;
}

.about-cta__title {
  color: var(--color-white);

  font-size:
    clamp(
      1.55rem,
      2.3vw,
      2rem
    );

  font-weight: var(--weight-semibold);

  line-height: 1.15;

  letter-spacing: -0.04em;
}

.about-cta__description {
  margin-top: 0.4rem;

  color: rgb(255 255 255 / 86%);

  font-size:
    clamp(
      0.92rem,
      1.05vw,
      1rem
    );

  line-height: 1.45;
}

.about-cta__actions {
  display: flex;

  flex-wrap: wrap;

  gap: 0.75rem;

  margin-right:
    clamp(
      0rem,
      18vw,
      16rem
    );
}

.about-cta__actions :deep(.button) {
  min-height: 46px;

  white-space: nowrap;
}

@media (max-width: 900px) {
  .about-cta {
    display: flex;

    flex-direction: column;
  }

  .about-cta__container {
    order: 1;

    flex-direction: column;

    align-items: flex-start;

    min-height: 0;
  }

  .about-cta__actions {
    margin-right: 0;
  }

  .about-cta__visual {
    position: relative;

    order: 2;

    width: 100%;
    height: 210px;
  }

  .about-cta__visual::before {
    background:
      linear-gradient(
        180deg,
        var(--color-green-900) 0%,
        rgb(7 84 72 / 0%) 46%
      );
  }
}

@media (max-width: 520px) {
  .about-cta__actions {
    width: 100%;
  }

  .about-cta__actions :deep(.button) {
    flex: 1 1 auto;
  }
}
</style>
