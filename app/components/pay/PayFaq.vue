<script setup lang="ts">
import { ArrowRight, Plus } from '@lucide/vue'

import { payFaqs } from '~/data/pay'

const openQuestion = ref<string | null>(null)

function toggle(question: string) {
  openQuestion.value = openQuestion.value === question
    ? null
    : question
}
</script>

<template>
  <section
    class="pay-faq"
    aria-labelledby="pay-faq-title"
  >
    <PageContainer>
      <div class="pay-faq__header">
        <div>
          <AppBadge>
            Payment FAQ
          </AppBadge>

          <h2 id="pay-faq-title">
            Common questions
          </h2>

          <p>Quick answers about paying for your booking.</p>
        </div>

        <AppButton
          to="/contact"
          variant="outline"
          size="md"
        >
          View all FAQs

          <ArrowRight
            :size="16"
            :stroke-width="2"
          />
        </AppButton>
      </div>

      <div class="pay-faq__list">
        <div
          v-for="item in payFaqs"
          :key="item.question"
          class="pay-faq__item"
          :class="{ 'pay-faq__item--open': openQuestion === item.question }"
        >
          <button
            type="button"
            :aria-expanded="openQuestion === item.question"
            @click="toggle(item.question)"
          >
            <span>{{ item.question }}</span>

            <Plus
              :size="16"
              :stroke-width="1.8"
            />
          </button>

          <p v-show="openQuestion === item.question">
            {{ item.answer }}
          </p>
        </div>
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.pay-faq {
  padding-block:
    clamp(
      2.25rem,
      4vw,
      3.5rem
    );

  background: var(--color-white);
}

.pay-faq__header {
  display: flex;

  justify-content: space-between;
  align-items: flex-end;

  gap: 1.5rem;
}

.pay-faq__header h2 {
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

.pay-faq__header p {
  margin-top: 0.35rem;

  color: var(--color-neutral-600);
}

.pay-faq__list {
  display: grid;

  grid-template-columns:
    repeat(
      2,
      minmax(0, 1fr)
    );

  grid-auto-flow: column;

  grid-template-rows:
    repeat(
      4,
      auto
    );

  gap: 0.7rem;

  margin-top: 1.35rem;
}

.pay-faq__item {
  background: var(--color-white);

  border:
    1px solid
    var(--color-border);

  border-radius: 12px;

  overflow: hidden;
}

.pay-faq__item--open {
  border-color: var(--color-green-200);
}

.pay-faq__item button {
  display: flex;

  justify-content: space-between;
  align-items: center;

  gap: 0.8rem;

  width: 100%;

  min-height: 58px;

  padding: 0.85rem 1rem;

  color: var(--color-navy-950);

  font: inherit;
  font-size: 0.92rem;
  font-weight: var(--weight-medium);

  text-align: left;

  background: transparent;

  cursor: pointer;
}

.pay-faq__item button:hover {
  background: var(--color-green-50);
}

.pay-faq__item button:focus-visible {
  outline:
    3px solid
    var(--color-green-200);

  outline-offset: -3px;
}

.pay-faq__item svg {
  flex: 0 0 auto;

  color: var(--color-neutral-500);

  transition: transform var(--transition-fast);
}

.pay-faq__item--open svg {
  transform: rotate(45deg);
}

.pay-faq__item p {
  padding:
    0
    1rem
    0.95rem;

  color: var(--color-neutral-600);

  font-size: 0.86rem;

  line-height: 1.5;
}

@media (max-width: 800px) {
  .pay-faq__header {
    flex-direction: column;

    align-items: flex-start;
  }

  .pay-faq__list {
    grid-template-columns: 1fr;

    grid-auto-flow: row;

    grid-template-rows: none;
  }
}
</style>
