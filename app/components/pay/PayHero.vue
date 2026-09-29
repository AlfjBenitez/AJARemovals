<script setup lang="ts">
import {
  CreditCard,
  Lock,
  Quote,
  ShieldCheck,
  Star,
} from '@lucide/vue'

import { payHeroPoints } from '~/data/pay'

const iconMap = {
  lock: Lock,
  card: CreditCard,
  shield: ShieldCheck,
}
</script>

<template>
  <section class="pay-hero">
    <div
      class="pay-hero__visual"
      aria-hidden="true"
    />

    <PageContainer class="pay-hero__container">
      <div class="pay-hero__copy">
        <AppBadge>
          Secure payment
        </AppBadge>

        <h1 class="pay-hero__title">
          <span>Complete your</span>

          <span class="pay-hero__title-accent">
            booking securely.
          </span>
        </h1>

        <p class="pay-hero__description">
          Pay easily with Stripe or Square. Your payment is secure,
          encrypted and processed by trusted providers.
        </p>

        <ul class="pay-hero__points">
          <li
            v-for="point in payHeroPoints"
            :key="point.title"
          >
            <span class="pay-hero__icon">
              <component
                :is="iconMap[point.icon]"
                :size="20"
                :stroke-width="1.75"
              />
            </span>

            <span>
              <strong>{{ point.title }}</strong>
              <span>{{ point.description }}</span>
            </span>
          </li>
        </ul>
      </div>
    </PageContainer>

    <figure class="quote-card">
      <Quote
        :size="22"
        :stroke-width="1.75"
        aria-hidden="true"
      />

      <blockquote>
        Simple and secure payment process. Fantastic service!
      </blockquote>

      <div
        class="quote-card__stars"
        aria-label="5 star review"
      >
        <Star
          v-for="star in 5"
          :key="star"
          :size="14"
          :stroke-width="1.6"
          fill="currentColor"
        />
      </div>

      <figcaption>Verified customer</figcaption>
    </figure>
  </section>
</template>

<style scoped>
.pay-hero {
  position: relative;

  overflow: hidden;

  background: var(--color-white);
}

.pay-hero__visual {
  position: absolute;

  inset:
    0
    0
    0
    auto;

  width: 46%;

  background-color: #e7eee9;

  background-image:
    url('/images/pay/pay-hero-counter-plants-and-towels.png');

  background-position: center 40%;

  background-repeat: no-repeat;
  background-size: cover;
}

.pay-hero__container {
  position: relative;

  z-index: 2;

  display: flex;

  align-items: center;

  min-height:
    clamp(
      380px,
      32vw,
      460px
    );

  padding-block:
    clamp(
      2.25rem,
      3vw,
      3rem
    );
}

.pay-hero__copy {
  width: min(640px, 52%);
}

.pay-hero__title {
  display: flex;

  flex-direction: column;

  margin-top: 0.75rem;

  color: var(--color-navy-950);

  font-size:
    clamp(
      2.35rem,
      3.4vw,
      3.45rem
    );

  font-weight: var(--weight-semibold);

  line-height: 1.02;

  letter-spacing: -0.05em;
}

.pay-hero__title span {
  display: block;
}

.pay-hero__title-accent {
  color: var(--color-green-700);
}

.pay-hero__description {
  max-width: 460px;

  margin-top: 0.9rem;

  color: var(--color-neutral-700);

  font-size: 1rem;

  line-height: 1.55;
}

.pay-hero__points {
  display: flex;

  flex-wrap: wrap;

  gap: 1rem 1.4rem;

  margin-top: 1.35rem;
}

.pay-hero__points li {
  display: flex;

  align-items: flex-start;

  gap: 0.6rem;

  max-width: 12.5rem;
}

.pay-hero__points strong,
.pay-hero__points li > span > span {
  display: block;
}

.pay-hero__points strong {
  color: var(--color-navy-950);

  font-size: 0.82rem;
  font-weight: var(--weight-semibold);

  line-height: 1.25;
}

.pay-hero__points li > span > span {
  margin-top: 0.12rem;

  color: var(--color-neutral-600);

  font-size: 0.72rem;

  line-height: 1.35;
}

.pay-hero__icon {
  display: grid;

  place-items: center;

  flex: 0 0 auto;

  margin-top: 0.05rem;

  color: var(--color-green-700);
}

.quote-card {
  position: absolute;

  z-index: 3;

  right:
    clamp(
      1.25rem,
      3vw,
      3.5rem
    );

  bottom:
    clamp(
      1.25rem,
      2.4vw,
      2rem
    );

  width: min(280px, 28vw);

  padding:
    1rem
    1.05rem
    0.95rem;

  background: var(--color-white);

  border-radius: 16px;

  box-shadow:
    0 16px 40px
    rgb(7 27 44 / 12%);
}

.quote-card svg {
  color: var(--color-green-700);
}

.quote-card blockquote {
  margin-top: 0.45rem;

  color: var(--color-navy-950);

  font-size: 0.95rem;
  font-weight: var(--weight-semibold);

  line-height: 1.35;

  letter-spacing: -0.02em;
}

.quote-card__stars {
  display: flex;

  gap: 0.15rem;

  margin-top: 0.55rem;

  color: #e0ac2b;
}

.quote-card figcaption {
  margin-top: 0.25rem;

  color: var(--color-neutral-600);

  font-size: 0.75rem;
}

@media (min-width: 1100px) {
  .pay-hero__title span {
    white-space: nowrap;
  }
}

@media (max-width: 980px) {
  .pay-hero {
    display: flex;

    flex-direction: column;
  }

  .pay-hero__container {
    order: 1;

    display: block;

    min-height: 0;
  }

  .pay-hero__copy {
    width: 100%;

    max-width: 640px;
  }

  .pay-hero__visual {
    position: relative;

    order: 2;

    width: 100%;
    height: 320px;
  }

  .quote-card {
    position: relative;

    order: 3;

    right: auto;
    bottom: auto;

    width: min(420px, calc(100% - 2rem));

    margin:
      -2.5rem
      auto
      1.25rem;
  }
}

@media (max-width: 560px) {
  .pay-hero__title {
    font-size:
      clamp(
        2.15rem,
        9vw,
        2.7rem
      );
  }

  .pay-hero__title span {
    white-space: normal;
  }

  .pay-hero__points li {
    max-width: none;

    flex: 1 1 160px;
  }
}
</style>
