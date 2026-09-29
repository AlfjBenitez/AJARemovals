<script setup lang="ts">
import {
  ArrowRight,
  CalendarDays,
  Cookie,
  CreditCard,
  MessageCircle,
  RefreshCcw,
  Shield,
} from '@lucide/vue'

import { policies } from '~/data/policies'
import type { PolicyIcon } from '~/data/policies'

const order = [
  'booking',
  'refunds',
  'privacy',
  'payment',
  'complaints',
  'cookies',
]

const cards = order.map(slug =>
  policies.find(policy => policy.slug === slug)!,
)

const iconMap: Record<PolicyIcon, unknown> = {
  terms: CalendarDays,
  booking: CalendarDays,
  refund: RefreshCcw,
  payment: CreditCard,
  privacy: Shield,
  cookie: Cookie,
  complaints: MessageCircle,
}
</script>

<template>
  <section
    class="policy-explore"
    aria-labelledby="policy-explore-title"
  >
    <PageContainer class="policy-explore__layout">
      <div>
        <AppBadge>
          Our policies
        </AppBadge>

        <h2 id="policy-explore-title">
          Explore all policies
        </h2>

        <p>
          Find detailed information about your rights, payments, cancellations
          and how we handle your data. Each policy is written in clear, simple language.
        </p>

        <ul>
          <li
            v-for="policy in cards"
            :key="policy.slug"
          >
            <NuxtLink :to="`/policies#${policy.slug}`">
              <span class="policy-explore__icon">
                <component
                  :is="iconMap[policy.icon]"
                  :size="18"
                  :stroke-width="1.75"
                />
              </span>

              <span>
                <strong>{{ policy.label }}</strong>
                <span>{{ policy.summary }}</span>
              </span>

              <ArrowRight
                :size="16"
                :stroke-width="2"
              />
            </NuxtLink>
          </li>
        </ul>
      </div>

      <aside class="policy-explore__help">
        <p>Have a question?</p>

        <h2>We’re here to help.</h2>

        <p>
          If you need clarification on any of our policies, our team is happy to assist.
        </p>

        <AppButton
          to="/contact"
          variant="light"
        >
          Contact us

          <ArrowRight
            :size="16"
            :stroke-width="2"
          />
        </AppButton>
      </aside>
    </PageContainer>
  </section>
</template>

<style scoped>
.policy-explore {
  padding-block:
    clamp(
      2rem,
      3.5vw,
      3rem
    );

  background: var(--color-white);
}

.policy-explore__layout {
  display: grid;

  grid-template-columns:
    minmax(0, 1.45fr)
    minmax(260px, 0.7fr);

  gap: 1.25rem;

  align-items: end;
}

.policy-explore h2 {
  margin-top: 0.6rem;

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

.policy-explore__layout > div > p {
  max-width: 640px;

  margin-top: 0.4rem;

  color: var(--color-neutral-600);

  line-height: 1.5;
}

.policy-explore ul {
  display: grid;

  grid-template-columns:
    repeat(
      2,
      minmax(0, 1fr)
    );

  gap: 0.75rem;

  margin-top: 1.15rem;
}

.policy-explore a {
  display: flex;

  align-items: flex-start;

  gap: 0.7rem;

  height: 100%;

  padding: 0.9rem;

  border:
    1px solid
    rgb(7 27 44 / 8%);

  border-radius: 14px;
}

.policy-explore a:hover {
  border-color: var(--color-green-200);
}

.policy-explore__icon {
  display: grid;

  place-items: center;

  width: 36px;
  height: 36px;

  flex: 0 0 auto;

  color: var(--color-green-700);

  background: var(--color-green-100);

  border-radius: var(--radius-pill);
}

.policy-explore strong,
.policy-explore a > span span {
  display: block;
}

.policy-explore strong {
  color: var(--color-navy-950);

  font-size: 0.92rem;
}

.policy-explore a > span span {
  margin-top: 0.18rem;

  color: var(--color-neutral-600);

  font-size: 0.78rem;

  line-height: 1.4;
}

.policy-explore a > svg {
  flex: 0 0 auto;

  margin-left: auto;

  color: var(--color-green-700);
}

.policy-explore__help {
  display: flex;

  flex-direction: column;
  align-items: flex-start;

  justify-content: flex-end;

  min-height: 320px;

  padding: 1.2rem;

  color: var(--color-white);

  background:
    linear-gradient(
      180deg,
      rgb(7 84 72 / 8%),
      rgb(7 84 72 / 72%)
    ),
    url('/images/policies/policies-explore-living-room.png')
    center / cover no-repeat;

  border-radius: 16px;
}

.policy-explore__help > p:first-child {
  font-size: 0.72rem;
  font-weight: var(--weight-semibold);

  letter-spacing: 0.06em;

  text-transform: uppercase;
}

.policy-explore__help h2 {
  margin-top: 0.35rem;

  color: var(--color-white);

  font-size: 1.55rem;
}

.policy-explore__help p {
  margin:
    0.4rem
    0
    0.9rem;

  color: rgb(255 255 255 / 88%);

  font-size: 0.9rem;

  line-height: 1.45;
}

@media (max-width: 900px) {
  .policy-explore__layout,
  .policy-explore ul {
    grid-template-columns: 1fr;
  }

  .policy-explore__help {
    min-height: 240px;
  }
}
</style>
