<script setup lang="ts">
import { ArrowRight, Plus } from '@lucide/vue'

import { contactFaqs } from '~/data/contact'

const openQuestion = ref<string | null>(null)

function toggle(question: string) {
  openQuestion.value = openQuestion.value === question
    ? null
    : question
}
</script>

<template>
  <section
    class="contact-faq"
    aria-labelledby="contact-faq-title"
  >
    <PageContainer>
      <div class="contact-faq__header">
        <div>
          <AppBadge>
            FAQ
          </AppBadge>

          <h2 id="contact-faq-title">
            Frequently asked questions
          </h2>

          <p>Quick answers to common questions. Still need help? Get in touch.</p>
        </div>

        <AppButton
          to="/services#faq"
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

      <div class="contact-faq__list">
        <div
          v-for="item in contactFaqs"
          :key="item.question"
          class="contact-faq__item"
          :class="{ 'contact-faq__item--open': openQuestion === item.question }"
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
.contact-faq {
  padding-bottom:
    clamp(
      2.25rem,
      4vw,
      3.25rem
    );

  background: var(--color-white);
}

.contact-faq__header {
  display: flex;

  justify-content: space-between;
  align-items: flex-end;

  gap: 1.5rem;
}

.contact-faq__header h2 {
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

.contact-faq__header p {
  margin-top: 0.35rem;

  color: var(--color-neutral-600);
}

.contact-faq__list {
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

  margin-top: 1.25rem;
}

.contact-faq__item {
  border:
    1px solid
    var(--color-border);

  border-radius: 12px;

  overflow: hidden;
}

.contact-faq__item--open {
  border-color: var(--color-green-200);
}

.contact-faq__item button {
  display: flex;

  justify-content: space-between;
  align-items: center;

  gap: 0.8rem;

  width: 100%;

  min-height: 56px;

  padding: 0.85rem 1rem;

  color: var(--color-navy-950);

  font: inherit;
  font-size: 0.92rem;
  font-weight: var(--weight-medium);

  text-align: left;

  background: transparent;

  cursor: pointer;
}

.contact-faq__item button:hover {
  background: var(--color-green-50);
}

.contact-faq__item svg {
  flex: 0 0 auto;

  color: var(--color-neutral-500);

  transition: transform var(--transition-fast);
}

.contact-faq__item--open svg {
  transform: rotate(45deg);
}

.contact-faq__item p {
  padding:
    0
    1rem
    0.95rem;

  color: var(--color-neutral-600);

  font-size: 0.86rem;

  line-height: 1.5;
}

@media (max-width: 800px) {
  .contact-faq__header {
    flex-direction: column;

    align-items: flex-start;
  }

  .contact-faq__list {
    grid-template-columns: 1fr;

    grid-auto-flow: row;

    grid-template-rows: none;
  }
}
</style>
