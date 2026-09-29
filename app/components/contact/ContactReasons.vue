<script setup lang="ts">
import {
  ArrowRight,
  CalendarClock,
  CalendarDays,
  CreditCard,
  MessageSquare,
} from '@lucide/vue'

import { contactReasons } from '~/data/contact'

const iconMap = {
  calendar: CalendarDays,
  card: CreditCard,
  reschedule: CalendarClock,
  message: MessageSquare,
}
</script>

<template>
  <section
    class="contact-reasons"
    aria-labelledby="contact-reasons-title"
  >
    <PageContainer>
      <AppBadge>
        How can we help?
      </AppBadge>

      <h2 id="contact-reasons-title">
        Common reasons to contact us
      </h2>

      <p>
        Whether you’re booking, need support, or have a specific request,
        we’re here to help.
      </p>

      <ul>
        <li
          v-for="reason in contactReasons"
          :key="reason.title"
        >
          <NuxtLink :to="reason.to">
            <span class="contact-reasons__icon">
              <component
                :is="iconMap[reason.icon]"
                :size="18"
                :stroke-width="1.75"
              />
            </span>

            <span>
              <strong>{{ reason.title }}</strong>
              <span>{{ reason.description }}</span>
            </span>

            <span
              class="contact-reasons__arrow"
              aria-hidden="true"
            >
              <ArrowRight
                :size="16"
                :stroke-width="2"
              />
            </span>
          </NuxtLink>
        </li>
      </ul>
    </PageContainer>
  </section>
</template>

<style scoped>
.contact-reasons {
  padding-block:
    clamp(
      2rem,
      3.5vw,
      3rem
    );

  background: var(--color-white);
}

.contact-reasons h2 {
  margin-top: 0.65rem;

  color: var(--color-navy-950);

  font-size:
    clamp(
      1.7rem,
      2.4vw,
      2.15rem
    );

  font-weight: var(--weight-semibold);

  letter-spacing: -0.04em;
}

.contact-reasons > :deep(p),
.contact-reasons p {
  margin-top: 0.4rem;

  color: var(--color-neutral-600);
}

.contact-reasons ul {
  display: grid;

  grid-template-columns:
    repeat(
      4,
      minmax(0, 1fr)
    );

  gap: 0.8rem;

  margin-top: 1.2rem;
}

.contact-reasons a {
  display: flex;

  align-items: flex-start;

  gap: 0.7rem;

  height: 100%;

  padding: 0.95rem;

  background: var(--color-white);

  border:
    1px solid
    rgb(7 27 44 / 8%);

  border-radius: 14px;
}

.contact-reasons a:hover {
  border-color: var(--color-green-200);
}

.contact-reasons__icon,
.contact-reasons__arrow {
  display: grid;

  place-items: center;

  flex: 0 0 auto;

  color: var(--color-green-700);

  background: var(--color-green-100);

  border-radius: var(--radius-pill);
}

.contact-reasons__icon {
  width: 36px;
  height: 36px;
}

.contact-reasons__arrow {
  width: 28px;
  height: 28px;

  margin-left: auto;

  align-self: center;

  background: transparent;
}

.contact-reasons strong,
.contact-reasons a > span span {
  display: block;
}

.contact-reasons strong {
  color: var(--color-navy-950);

  font-size: 0.92rem;
}

.contact-reasons a > span span {
  margin-top: 0.2rem;

  color: var(--color-neutral-600);

  font-size: 0.78rem;

  line-height: 1.4;
}

@media (max-width: 980px) {
  .contact-reasons ul {
    grid-template-columns:
      repeat(
        2,
        minmax(0, 1fr)
      );
  }
}

@media (max-width: 560px) {
  .contact-reasons ul {
    grid-template-columns: 1fr;
  }
}
</style>
