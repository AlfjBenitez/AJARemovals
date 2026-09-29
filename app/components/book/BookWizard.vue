<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'

const {
  currentStep,
  submitted,
  continueLabel,
  contact,
  back,
  continueStep,
  resetBooking,
} = useBookSelection()
</script>

<template>
  <section
    id="book-wizard"
    class="book-wizard"
  >
    <PageContainer class="book-wizard__layout">
      <div class="book-wizard__main">
        <div
          v-if="submitted"
          class="book-done"
        >
          <p class="book-done__step">
            Request received
          </p>

          <h2
            id="book-step-title"
            class="book-done__title"
            tabindex="-1"
          >
            We’ll email your quote shortly.
          </h2>

          <p class="book-done__copy">
            Thanks {{ contact.name }}. Nothing is charged yet.
            We’ll send a clear, upfront price to {{ contact.email }}
            and you can confirm the booking from there.
          </p>

          <AppButton
            variant="outline"
            @click="resetBooking"
          >
            Start another booking
          </AppButton>
        </div>

        <template v-else>
          <BookChooser v-if="currentStep === 1" />
          <BookProperty v-else-if="currentStep === 2" />
          <BookSchedule v-else-if="currentStep === 3" />
          <BookDetails v-else-if="currentStep === 4" />
          <BookReview v-else />

          <div class="book-wizard__nav">
            <AppButton
              v-if="currentStep > 1"
              variant="outline"
              @click="back"
            >
              Back
            </AppButton>

            <AppButton @click="continueStep">
              {{ continueLabel }}

              <ArrowRight
                :size="16"
                :stroke-width="2"
              />
            </AppButton>
          </div>
        </template>
      </div>

      <BookSummary />
    </PageContainer>
  </section>
</template>

<style scoped>
.book-wizard {
  scroll-margin-top: 1rem;

  background: var(--color-neutral-50);
}

.book-wizard__layout {
  display: grid;

  grid-template-columns:
    minmax(0, 1.7fr)
    minmax(250px, 0.72fr);

  align-items: start;

  gap:
    clamp(
      1rem,
      1.6vw,
      1.35rem
    );

  padding-block:
    clamp(
      1.75rem,
      2.6vw,
      2.35rem
    )
    1.35rem;
}

.book-wizard__nav {
  display: flex;

  flex-wrap: wrap;

  gap: 0.75rem;

  margin-top: 1.25rem;
}

.book-done__step,
.book-wizard :deep(.step-kicker) {
  color: var(--color-green-800);

  font-size: 0.72rem;
  font-weight: var(--weight-semibold);

  letter-spacing: 0.06em;

  text-transform: uppercase;
}

.book-done__title,
.book-wizard :deep(.step-title) {
  margin-top: 0.35rem;

  color: var(--color-navy-950);

  font-size:
    clamp(
      1.7rem,
      2.4vw,
      2.15rem
    );

  font-weight: var(--weight-semibold);

  line-height: 1.1;

  letter-spacing: -0.04em;
}

.book-done__title:focus,
.book-wizard :deep(.step-title:focus) {
  outline: none;
}

.book-done__copy,
.book-wizard :deep(.step-copy) {
  max-width: 640px;

  margin-top: 0.4rem;

  color: var(--color-neutral-600);

  font-size: 0.95rem;

  line-height: 1.5;
}

.book-done__copy {
  margin-bottom: 1.1rem;
}

.book-wizard :deep(.step-note) {
  margin-top: 0.85rem;

  padding:
    0.7rem
    0.85rem;

  color: var(--color-green-950);

  font-size: 0.9rem;
  font-weight: var(--weight-semibold);

  background: var(--color-green-50);

  border:
    1px solid
    var(--color-green-200);

  border-radius: 10px;
}

.book-wizard :deep(.choice-grid) {
  display: grid;

  grid-template-columns:
    repeat(
      3,
      minmax(0, 1fr)
    );

  gap: 0.75rem;

  margin-top: 1rem;
}

.book-wizard :deep(.choice),
.book-wizard :deep(.addon-pick) {
  display: flex;

  gap: 0.7rem;

  width: 100%;

  padding: 0.9rem;

  text-align: left;

  background: var(--color-white);

  border:
    2px solid
    rgb(7 27 44 / 8%);

  border-radius: 12px;

  cursor: pointer;
}

.book-wizard :deep(.choice strong),
.book-wizard :deep(.addon-pick strong) {
  display: block;

  color: var(--color-navy-950);

  font-size: 0.92rem;
}

.book-wizard :deep(.choice__text > span),
.book-wizard :deep(.addon-pick__text > span) {
  display: block;

  margin-top: 0.15rem;

  color: var(--color-neutral-600);

  font-size: 0.78rem;

  line-height: 1.35;
}

.book-wizard :deep(.choice--selected),
.book-wizard :deep(.addon-pick--selected) {
  border-color: var(--color-green-700);

  box-shadow:
    0 8px 22px
    rgb(7 84 72 / 10%);
}

.book-wizard :deep(.choice__icon),
.book-wizard :deep(.addon-pick__icon) {
  display: grid;

  place-items: center;

  width: 36px;
  height: 36px;

  flex: 0 0 auto;

  color: var(--color-green-700);

  background: var(--color-green-100);

  border-radius: 10px;
}

.book-wizard :deep(.step-block) {
  margin-top: 1.35rem;
}

.book-wizard :deep(.step-label) {
  color: var(--color-navy-950);

  font-size: 0.92rem;
  font-weight: var(--weight-semibold);
}

.book-wizard :deep(.chip-row) {
  display: flex;

  flex-wrap: wrap;

  gap: 0.5rem;

  margin-top: 0.65rem;
}

.book-wizard :deep(.chip) {
  min-width: 3.2rem;

  min-height: 42px;

  padding:
    0.45rem
    0.8rem;

  color: var(--color-navy-950);

  font-size: 0.88rem;
  font-weight: var(--weight-semibold);

  background: var(--color-white);

  border:
    2px solid
    rgb(7 27 44 / 8%);

  border-radius: 10px;

  cursor: pointer;
}

.book-wizard :deep(.chip--selected) {
  color: var(--color-green-900);

  background: var(--color-green-50);

  border-color: var(--color-green-700);
}

.book-wizard :deep(.field-grid) {
  display: grid;

  grid-template-columns:
    repeat(
      2,
      minmax(0, 1fr)
    );

  gap: 0.85rem;

  margin-top: 1.1rem;
}

.book-wizard :deep(.field) {
  display: grid;

  gap: 0.35rem;

  min-width: 0;
}

.book-wizard :deep(.field--wide) {
  grid-column: 1 / -1;
}

.book-wizard :deep(.field span) {
  color: var(--color-navy-950);

  font-size: 0.84rem;
  font-weight: var(--weight-semibold);
}

.book-wizard :deep(.field input),
.book-wizard :deep(.field textarea) {
  width: 100%;

  min-height: 46px;

  padding:
    0.7rem
    0.8rem;

  color: var(--color-navy-950);

  font: inherit;
  font-size: 0.95rem;

  background: var(--color-white);

  border:
    1px solid
    var(--color-neutral-300);

  border-radius: 10px;
}

.book-wizard :deep(.field textarea) {
  min-height: 110px;

  resize: vertical;
}

.book-wizard :deep(.field input:focus),
.book-wizard :deep(.field textarea:focus),
.book-wizard :deep(.choice:focus-visible),
.book-wizard :deep(.chip:focus-visible),
.book-wizard :deep(.addon-pick:focus-visible) {
  outline:
    3px solid
    var(--color-green-200);

  outline-offset: 2px;
}

.book-wizard :deep(.addon-list) {
  display: grid;

  grid-template-columns:
    repeat(
      2,
      minmax(0, 1fr)
    );

  gap: 0.75rem;

  margin-top: 0.75rem;
}

.book-wizard :deep(.review-list) {
  display: grid;

  gap: 0.75rem;

  margin-top: 1.1rem;
}

.book-wizard :deep(.review-block) {
  padding: 0.95rem 1rem;

  background: var(--color-white);

  border:
    1px solid
    rgb(7 27 44 / 8%);

  border-radius: 12px;
}

.book-wizard :deep(.review-block header) {
  display: flex;

  justify-content: space-between;
  align-items: center;

  gap: 0.75rem;
}

.book-wizard :deep(.review-block h3) {
  color: var(--color-navy-950);

  font-size: 0.95rem;
  font-weight: var(--weight-semibold);
}

.book-wizard :deep(.review-block button) {
  padding: 0;

  color: var(--color-green-800);

  font: inherit;
  font-size: 0.82rem;
  font-weight: var(--weight-semibold);

  background: transparent;

  border: 0;

  cursor: pointer;
}

.book-wizard :deep(.review-block p) {
  margin-top: 0.35rem;

  color: var(--color-neutral-700);

  font-size: 0.9rem;

  line-height: 1.45;
}

@media (max-width: 860px) {
  .book-wizard__layout,
  .book-wizard :deep(.choice-grid),
  .book-wizard :deep(.field-grid),
  .book-wizard :deep(.addon-list) {
    grid-template-columns: 1fr;
  }
}
</style>
