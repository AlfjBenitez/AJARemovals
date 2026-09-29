<script setup lang="ts">
import { bookSteps } from '~/data/book'

const {
  currentStep,
  maxReached,
  submitted,
  goTo,
} = useBookSelection()

function openStep(step: number) {
  goTo(step)
}
</script>

<template>
  <nav
    class="book-stepper"
    aria-label="Booking progress"
  >
    <PageContainer>
      <ol class="book-stepper__list">
        <li
          v-for="(step, index) in bookSteps"
          :key="step.number"
          class="book-stepper__step"
          :class="{
            'book-stepper__step--current':
              index + 1 === currentStep && !submitted,
            'book-stepper__step--complete':
              index + 1 < currentStep || submitted,
          }"
        >
          <button
            type="button"
            class="book-stepper__button"
            :aria-current="index + 1 === currentStep && !submitted ? 'step' : undefined"
            :disabled="submitted || index + 1 > maxReached"
            @click="openStep(index + 1)"
          >
            <span class="book-stepper__number">
              {{ step.number }}
            </span>

            <span class="book-stepper__copy">
              <strong>{{ step.title }}</strong>
              <span>{{ step.description }}</span>
            </span>
          </button>
        </li>
      </ol>
    </PageContainer>
  </nav>
</template>

<style scoped>
.book-stepper {
  background: var(--color-white);

  border-bottom:
    1px solid
    rgb(7 27 44 / 6%);
}

.book-stepper__list {
  display: grid;

  grid-template-columns:
    repeat(
      5,
      minmax(0, 1fr)
    );

  padding-block:
    1.15rem
    1.25rem;
}

.book-stepper__step {
  position: relative;

  min-width: 0;

  text-align: center;
}

.book-stepper__button {
  position: relative;

  display: flex;

  flex-direction: column;
  align-items: center;

  width: 100%;

  padding: 0;

  font: inherit;

  text-align: center;

  background: transparent;

  border: 0;

  cursor: pointer;
}

.book-stepper__button:disabled {
  cursor: default;
}

.book-stepper__button:focus-visible {
  outline:
    3px solid
    var(--color-green-200);

  outline-offset: 4px;

  border-radius: 12px;
}

.book-stepper__button:not(:disabled):hover .book-stepper__copy strong {
  color: var(--color-green-800);
}

.book-stepper__step::before {
  position: absolute;

  top: 15px;
  right: 50%;
  left: -50%;

  height: 1px;

  content: '';

  background: var(--color-neutral-300);
}

.book-stepper__step:first-child::before {
  display: none;
}

.book-stepper__number {
  position: relative;

  z-index: 1;

  display: grid;

  place-items: center;

  width: 30px;
  height: 30px;

  color: var(--color-neutral-600);

  font-size: 0.82rem;
  font-weight: var(--weight-semibold);

  background: var(--color-white);

  border:
    1px solid
    var(--color-neutral-300);

  border-radius: var(--radius-pill);
}

.book-stepper__step--current .book-stepper__number,
.book-stepper__step--complete .book-stepper__number {
  color: var(--color-white);

  background: var(--color-green-700);

  border-color: var(--color-green-700);
}

.book-stepper__copy {
  display: grid;

  gap: 0.12rem;

  margin-top: 0.45rem;
}

.book-stepper__copy strong {
  color: var(--color-navy-950);

  font-size: 0.84rem;
  font-weight: var(--weight-semibold);

  line-height: 1.2;
}

.book-stepper__copy span {
  color: var(--color-neutral-600);

  font-size: 0.72rem;

  line-height: 1.3;
}

.book-stepper__step--current .book-stepper__copy strong {
  color: var(--color-green-800);
}

@media (max-width: 760px) {
  .book-stepper__list {
    gap: 0.15rem;
  }

  .book-stepper__copy strong {
    font-size: 0.72rem;
  }

  .book-stepper__copy span {
    font-size: 0.62rem;
  }
}

@media (max-width: 520px) {
  .book-stepper__number {
    width: 26px;
    height: 26px;

    font-size: 0.75rem;
  }

  .book-stepper__step::before {
    top: 13px;
  }

  .book-stepper__copy span {
    display: none;
  }
}
</style>
