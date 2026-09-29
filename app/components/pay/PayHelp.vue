<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
</script>

<template>
  <section
    class="pay-help"
    aria-labelledby="pay-help-title"
  >
    <div
      class="pay-help__visual"
      aria-hidden="true"
    />

    <PageContainer class="pay-help__container">
      <div class="pay-help__copy">
        <p class="pay-help__label">
          Need help?
        </p>

        <h2 id="pay-help-title">
          Still have questions?
        </h2>

        <p>
          Our team is here to help with payments, bookings or any other
          questions. Get in touch and we’ll be happy to assist.
        </p>
      </div>

      <AppButton
        to="/contact"
        variant="light"
        class="pay-help__button"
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
.pay-help {
  position: relative;

  overflow: hidden;

  background: var(--color-green-900);
}

.pay-help__visual {
  position: absolute;

  inset:
    0
    0
    0
    auto;

  width: 42%;

  background-color: #d7ded8;

  background-image:
    url('/images/pay/pay-help-kitchen-with-plants.png');

  background-position: center;

  background-repeat: no-repeat;
  background-size: cover;
}

.pay-help__visual::before {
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

.pay-help__container {
  position: relative;

  z-index: 2;

  display: flex;

  justify-content: space-between;
  align-items: center;

  gap: 1.5rem;

  min-height: 168px;

  padding-block: 1.6rem;
}

.pay-help__copy {
  max-width: 620px;
}

.pay-help__label {
  color: rgb(255 255 255 / 78%);

  font-size: 0.72rem;
  font-weight: var(--weight-semibold);

  letter-spacing: 0.08em;

  text-transform: uppercase;
}

.pay-help__copy h2 {
  margin-top: 0.35rem;

  color: var(--color-white);

  font-size:
    clamp(
      1.6rem,
      2.3vw,
      2rem
    );

  font-weight: var(--weight-semibold);

  letter-spacing: -0.04em;
}

.pay-help__copy p {
  max-width: 520px;

  margin-top: 0.45rem;

  color: rgb(255 255 255 / 86%);

  font-size: 0.95rem;

  line-height: 1.5;
}

.pay-help__button {
  flex: 0 0 auto;

  margin-right:
    clamp(
      0rem,
      10vw,
      8rem
    );
}

@media (max-width: 860px) {
  .pay-help {
    display: flex;

    flex-direction: column;
  }

  .pay-help__container {
    order: 1;

    flex-direction: column;

    align-items: flex-start;
  }

  .pay-help__button {
    margin-right: 0;
  }

  .pay-help__visual {
    position: relative;

    order: 2;

    width: 100%;
    height: 190px;
  }

  .pay-help__visual::before {
    background:
      linear-gradient(
        180deg,
        var(--color-green-900) 0%,
        rgb(7 84 72 / 0%) 48%
      );
  }
}
</style>
