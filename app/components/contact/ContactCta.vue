<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
</script>

<template>
  <section
    class="contact-cta"
    aria-labelledby="contact-cta-title"
  >
    <div
      class="contact-cta__visual"
      aria-hidden="true"
    />

    <PageContainer class="contact-cta__container">
      <div>
        <p class="contact-cta__label">
          Still have questions?
        </p>

        <h2 id="contact-cta-title">
          We’re here to help.
        </h2>

        <p>
          Our friendly team is ready to answer your questions and help you
          find the right cleaning service for your needs.
        </p>
      </div>

      <AppButton
        href="#contact-form"
        variant="light"
        class="contact-cta__button"
      >
        Contact us

        <ArrowRight
          :size="16"
          :stroke-width="2"
        />
      </AppButton>
    </PageContainer>
  </section>
</template>

<style scoped>
.contact-cta {
  position: relative;

  overflow: hidden;

  background: var(--color-green-900);
}

.contact-cta__visual {
  position: absolute;

  inset:
    0
    0
    0
    auto;

  width: 42%;

  background-color: #d7ded8;

  background-image:
    url('/images/contact/contact-cta-living-room-sofa.png');

  background-position: center;

  background-repeat: no-repeat;
  background-size: cover;
}

.contact-cta__visual::before {
  position: absolute;

  inset: 0;

  content: '';

  background:
    linear-gradient(
      90deg,
      var(--color-green-900) 0%,
      rgb(7 84 72 / 18%) 55%,
      rgb(7 84 72 / 0%) 100%
    );
}

.contact-cta__container {
  position: relative;

  z-index: 2;

  display: flex;

  justify-content: space-between;
  align-items: center;

  gap: 1.5rem;

  min-height: 180px;

  padding-block: 1.7rem;
}

.contact-cta__container > div {
  max-width: 640px;
}

.contact-cta__label {
  color: rgb(255 255 255 / 78%);

  font-size: 0.72rem;
  font-weight: var(--weight-semibold);

  letter-spacing: 0.08em;

  text-transform: uppercase;
}

.contact-cta h2 {
  margin-top: 0.35rem;

  color: var(--color-white);

  font-size:
    clamp(
      1.7rem,
      2.4vw,
      2.15rem
    );

  font-weight: var(--weight-semibold);

  letter-spacing: -0.04em;
}

.contact-cta p {
  max-width: 540px;

  margin-top: 0.45rem;

  color: rgb(255 255 255 / 86%);

  font-size: 0.98rem;

  line-height: 1.5;
}

.contact-cta__button {
  flex: 0 0 auto;

  margin-right:
    clamp(
      0rem,
      10vw,
      8rem
    );
}

@media (max-width: 860px) {
  .contact-cta {
    display: flex;

    flex-direction: column;
  }

  .contact-cta__container {
    order: 1;

    flex-direction: column;

    align-items: flex-start;
  }

  .contact-cta__button {
    margin-right: 0;
  }

  .contact-cta__visual {
    position: relative;

    order: 2;

    width: 100%;
    height: 200px;
  }

  .contact-cta__visual::before {
    background:
      linear-gradient(
        180deg,
        var(--color-green-900) 0%,
        rgb(7 84 72 / 0%) 48%
      );
  }
}
</style>
