<script setup lang="ts">
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Clock,
  House,
  MapPin,
} from '@lucide/vue'

import { bookFaqQuestions, bookImages } from '~/data/book'
import { serviceFaqs } from '~/data/faqs'

const iconCycle = [Clock, House, MapPin, CalendarDays]

const faqs = bookFaqQuestions.map((question, index) => {
  const match = serviceFaqs.find(item => item.question === question)

  return {
    question,
    answer: match?.answer ?? '',
    icon: iconCycle[index] ?? Clock,
  }
})

const openQuestion = ref<string | null>(null)

function toggle(question: string) {
  openQuestion.value = openQuestion.value === question
    ? null
    : question
}
</script>

<template>
  <section class="book-assist">
    <PageContainer class="book-assist__layout">
      <article class="help-card">
        <img
          :src="bookImages.help"
          :alt="bookImages.helpAlt"
          class="help-card__image"
        >

        <div class="help-card__copy">
          <AppBadge>
            Not sure?
          </AppBadge>

          <h2 class="help-card__title">
            Need help choosing?
          </h2>

          <p>
            If you’re unsure which service is right for you,
            we’re happy to help.
          </p>

          <AppButton
            to="/contact"
            variant="outline"
            size="md"
            class="help-card__cta"
          >
            Contact us

            <ArrowRight
              :size="16"
              :stroke-width="2"
            />
          </AppButton>
        </div>
      </article>

      <div class="book-answers">
        <p class="book-answers__label">
          FAQ
        </p>

        <h2 class="book-answers__title">
          Quick answers
        </h2>

        <div class="book-answers__list">
          <div
            v-for="item in faqs"
            :key="item.question"
            class="book-answer"
            :class="{
              'book-answer--open': openQuestion === item.question,
            }"
          >
            <button
              type="button"
              class="book-answer__trigger"
              :aria-expanded="openQuestion === item.question"
              @click="toggle(item.question)"
            >
              <span class="book-answer__icon">
                <component
                  :is="item.icon"
                  :size="16"
                  :stroke-width="1.75"
                />
              </span>

              <span>{{ item.question }}</span>

              <ChevronDown
                class="book-answer__chevron"
                :size="16"
                :stroke-width="1.8"
              />
            </button>

            <p
              v-show="openQuestion === item.question"
              class="book-answer__panel"
            >
              {{ item.answer }}
            </p>
          </div>
        </div>
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.book-assist {
  padding-bottom:
    clamp(
      2rem,
      3vw,
      2.75rem
    );

  background: var(--color-neutral-50);
}

.book-assist__layout {
  display: grid;

  grid-template-columns:
    minmax(0, 1.05fr)
    minmax(0, 0.95fr);

  gap:
    clamp(
      1rem,
      1.8vw,
      1.5rem
    );
}

.help-card {
  display: grid;

  grid-template-columns:
    minmax(140px, 0.72fr)
    minmax(0, 1fr);

  min-width: 0;

  overflow: hidden;

  background: var(--color-white);

  border:
    1px solid
    rgb(7 27 44 / 7%);

  border-radius: var(--radius-lg);

  box-shadow:
    0 8px 24px
    rgb(7 27 44 / 4%);
}

.help-card__image {
  width: 100%;
  height: 100%;

  min-height: 220px;

  object-fit: cover;
  object-position: center;
}

.help-card__copy {
  display: flex;

  flex-direction: column;
  align-items: flex-start;

  padding:
    1.25rem
    1.2rem;
}

.help-card__title {
  margin-top: 0.65rem;

  color: var(--color-navy-950);

  font-size: 1.45rem;

  font-weight: var(--weight-semibold);

  line-height: 1.15;

  letter-spacing: -0.035em;
}

.help-card__copy p {
  margin-top: 0.55rem;

  color: var(--color-neutral-600);

  font-size: 0.92rem;

  line-height: 1.5;
}

.help-card__cta {
  min-height: 42px;

  margin-top: 1rem;

  padding-inline: 1rem;
}

.book-answers__label {
  color: var(--color-green-800);

  font-size: 0.72rem;
  font-weight: var(--weight-semibold);

  letter-spacing: 0.08em;

  text-transform: uppercase;
}

.book-answers__title {
  margin-top: 0.25rem;

  color: var(--color-navy-950);

  font-size: 1.45rem;

  font-weight: var(--weight-semibold);

  letter-spacing: -0.035em;
}

.book-answers__list {
  display: grid;

  gap: 0.65rem;

  margin-top: 0.9rem;
}

.book-answer {
  background: var(--color-white);

  border:
    1px solid
    var(--color-border);

  border-radius: 12px;

  overflow: hidden;
}

.book-answer--open {
  border-color: var(--color-green-200);
}

.book-answer__trigger {
  display: flex;

  align-items: center;

  gap: 0.7rem;

  width: 100%;

  min-height: 52px;

  padding: 0.75rem 0.9rem;

  color: var(--color-navy-950);

  font-size: 0.9rem;
  font-weight: var(--weight-medium);

  text-align: left;

  background: transparent;

  cursor: pointer;
}

.book-answer__trigger:hover {
  background: var(--color-green-50);
}

.book-answer__trigger:focus-visible {
  outline:
    3px solid
    var(--color-green-200);

  outline-offset: -3px;
}

.book-answer__icon {
  display: grid;

  place-items: center;

  width: 28px;
  height: 28px;

  flex: 0 0 auto;

  color: var(--color-green-700);

  background: var(--color-green-50);

  border-radius: var(--radius-pill);
}

.book-answer__trigger > span:nth-child(2) {
  flex: 1;
}

.book-answer__chevron {
  flex: 0 0 auto;

  color: var(--color-neutral-500);

  transition:
    transform
    var(--transition-fast);
}

.book-answer--open .book-answer__chevron {
  transform: rotate(180deg);
}

.book-answer__panel {
  padding:
    0
    0.95rem
    0.9rem
    2.7rem;

  color: var(--color-neutral-600);

  font-size: 0.85rem;

  line-height: 1.5;
}

@media (max-width: 860px) {
  .book-assist__layout,
  .help-card {
    grid-template-columns: 1fr;
  }

  .help-card__image {
    max-height: 220px;
  }
}
</style>
