<script setup lang="ts">
import {
  CircleCheck,
  CreditCard,
  Lock,
  ShieldCheck,
} from '@lucide/vue'

import { payAssurances } from '~/data/pay'

const icons = [Lock, ShieldCheck, CreditCard, CircleCheck]
</script>

<template>
  <section
    class="pay-assurance"
    aria-label="Payment assurances"
  >
    <PageContainer>
      <ul>
        <li
          v-for="(item, index) in payAssurances"
          :key="item.title"
        >
          <span>
            <component
              :is="icons[index]"
              :size="18"
              :stroke-width="1.75"
            />
          </span>

          <span>
            <strong>{{ item.title }}</strong>
            <span>{{ item.description }}</span>
          </span>
        </li>
      </ul>
    </PageContainer>
  </section>
</template>

<style scoped>
.pay-assurance {
  background: var(--color-white);

  border-block:
    1px solid
    rgb(7 27 44 / 6%);
}

.pay-assurance ul {
  display: grid;

  grid-template-columns:
    repeat(
      4,
      minmax(0, 1fr)
    );

  gap: 1rem;

  padding-block: 1.15rem;
}

.pay-assurance li {
  display: flex;

  align-items: flex-start;

  gap: 0.65rem;

  min-width: 0;
}

.pay-assurance li > span:first-child {
  display: grid;

  place-items: center;

  width: 34px;
  height: 34px;

  flex: 0 0 auto;

  color: var(--color-green-700);

  background: var(--color-green-100);

  border-radius: var(--radius-pill);
}

.pay-assurance strong,
.pay-assurance li span span {
  display: block;
}

.pay-assurance strong {
  color: var(--color-navy-950);

  font-size: 0.84rem;
}

.pay-assurance li span span {
  margin-top: 0.1rem;

  color: var(--color-neutral-600);

  font-size: 0.74rem;

  line-height: 1.35;
}

@media (max-width: 900px) {
  .pay-assurance ul {
    grid-template-columns:
      repeat(
        2,
        minmax(0, 1fr)
      );
  }
}

@media (max-width: 520px) {
  .pay-assurance ul {
    grid-template-columns: 1fr;
  }
}
</style>
