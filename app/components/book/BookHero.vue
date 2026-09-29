<script setup lang="ts">
import {
  CalendarDays,
  CreditCard,
  ShieldCheck,
} from '@lucide/vue'

import {
  bookHeroPoints,
} from '~/data/book'

const iconMap = {
  calendar: CalendarDays,
  card: CreditCard,
  shield: ShieldCheck,
  tag: ShieldCheck,
  people: ShieldCheck,
}
</script>

<template>
  <section class="book-hero">
    <div
      class="book-hero__visual"
      aria-hidden="true"
    />

    <PageContainer class="book-hero__container">
      <div class="book-hero__copy">
        <AppBadge>
          Book a Clean
        </AppBadge>

        <h1 class="book-hero__title">
          <span>Get a quote</span>

          <span class="book-hero__title-accent">
            in minutes.
          </span>
        </h1>

        <p class="book-hero__description">
          Tell us about your property and we’ll give you
          a clear, upfront price with no hidden fees.
        </p>

        <ul class="book-hero__points">
          <li
            v-for="point in bookHeroPoints"
            :key="point.title"
          >
            <span class="book-hero__icon">
              <component
                :is="iconMap[point.icon]"
                :size="22"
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
  </section>
</template>

<style scoped>
.book-hero {
  position: relative;

  overflow: hidden;

  background: var(--color-white);
}

.book-hero__visual {
  position: absolute;

  inset:
    0
    0
    0
    auto;

  width: 46%;

  background-color: #e7eee9;

  background-image:
    url('/images/book/book-hero-living-room-with-cleaner.png');

  background-position: center 30%;

  background-repeat: no-repeat;
  background-size: cover;
}

.book-hero__container {
  position: relative;

  z-index: 2;

  display: flex;

  align-items: center;

  min-height:
    clamp(
      360px,
      30vw,
      440px
    );

  padding-top:
    clamp(
      2.25rem,
      3vw,
      2.85rem
    );

  padding-bottom:
    clamp(
      1.75rem,
      2.4vw,
      2.25rem
    );
}

.book-hero__copy {
  width: min(620px, 52%);
}

.book-hero__title {
  display: flex;

  flex-direction: column;

  margin-top: 0.75rem;

  color: var(--color-navy-950);

  font-size:
    clamp(
      2.35rem,
      3.3vw,
      3.35rem
    );

  font-weight: var(--weight-semibold);

  line-height: 1.02;

  letter-spacing: -0.05em;
}

.book-hero__title span {
  display: block;
}

.book-hero__title-accent {
  color: var(--color-green-700);
}

.book-hero__description {
  max-width: 460px;

  margin-top: 0.85rem;

  color: var(--color-neutral-700);

  font-size: 1rem;

  line-height: 1.55;
}

.book-hero__points {
  display: flex;

  flex-wrap: wrap;

  gap: 1rem 1.5rem;

  margin-top: 1.35rem;
}

.book-hero__points li {
  display: flex;

  align-items: flex-start;

  gap: 0.6rem;

  max-width: 10.5rem;
}

.book-hero__points strong,
.book-hero__points li > span > span {
  display: block;
}

.book-hero__points strong {
  color: var(--color-navy-950);

  font-size: 0.82rem;
  font-weight: var(--weight-semibold);

  line-height: 1.25;
}

.book-hero__points li > span > span {
  margin-top: 0.12rem;

  color: var(--color-neutral-600);

  font-size: 0.72rem;

  line-height: 1.35;
}

.book-hero__icon {
  display: grid;

  place-items: center;

  flex: 0 0 auto;

  margin-top: 0.05rem;

  color: var(--color-green-700);
}

@media (min-width: 1100px) {
  .book-hero__title span {
    white-space: nowrap;
  }
}

@media (max-width: 1100px) {
  .book-hero__copy {
    width: min(520px, 54%);
  }

  .book-hero__visual {
    width: 42%;
  }
}

@media (max-width: 860px) {
  .book-hero {
    display: flex;

    flex-direction: column;
  }

  .book-hero__container {
    order: 1;

    display: block;

    min-height: 0;
  }

  .book-hero__copy {
    width: 100%;

    max-width: 640px;
  }

  .book-hero__visual {
    position: relative;

    order: 2;

    width: 100%;
    height: 320px;

    background-position: center 40%;
  }
}

@media (max-width: 560px) {
  .book-hero__title {
    font-size:
      clamp(
        2.15rem,
        9vw,
        2.7rem
      );
  }

  .book-hero__title span {
    white-space: normal;
  }

  .book-hero__points li {
    max-width: none;

    flex: 1 1 140px;
  }
}
</style>
