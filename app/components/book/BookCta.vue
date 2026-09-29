<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'

const {
  currentStep,
  submitted,
  continueLabel,
  back,
  continueStep,
} = useBookSelection()

function onContinue() {
  continueStep()
}
</script>

<template>
  <section
    class="book-cta"
    aria-labelledby="book-cta-title"
  >
    <div
      class="book-cta__visual"
      aria-hidden="true"
    />

    <PageContainer class="book-cta__container">
      <div class="book-cta__copy">
        <p class="book-cta__label">
          {{ submitted ? 'Request received' : 'Ready to book?' }}
        </p>

        <h2
          id="book-cta-title"
          class="book-cta__title"
        >
          {{
            submitted
              ? 'Your quote is on its way.'
              : 'A cleaner, healthier space is just a few steps away.'
          }}
        </h2>

        <p class="book-cta__description">
          {{
            submitted
              ? 'We’ll email a clear price. Nothing is charged until you accept it.'
              : 'Get your personalised quote now and secure your booking online.'
          }}
        </p>
      </div>

      <div class="book-cta__actions">
        <AppButton
          v-if="currentStep > 1 && !submitted"
          variant="outline-light"
          @click="back"
        >
          Back
        </AppButton>

        <AppButton
          v-if="!submitted"
          variant="light"
          size="md"
          class="book-cta__button"
          @click="onContinue"
        >
          {{ continueLabel }}

          <ArrowRight
            :size="16"
            :stroke-width="2"
          />
        </AppButton>

        <AppButton
          v-else
          to="/"
          variant="light"
          size="md"
          class="book-cta__button"
        >
          Back to home
        </AppButton>
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.book-cta {
  position: relative;

  overflow: hidden;

  background: var(--color-green-900);
}

.book-cta__visual {
  position: absolute;

  inset:
    0
    0
    0
    auto;

  width: 38%;

  background-color: #d7ded8;

  background-image:
    url('/images/book/book-cta-plants-living-room.png');

  background-position: center;

  background-repeat: no-repeat;
  background-size: cover;
}

.book-cta__visual::before {
  position: absolute;

  inset: 0;

  content: '';

  background:
    linear-gradient(
      90deg,
      var(--color-green-900) 0%,
      rgb(7 84 72 / 15%) 55%,
      rgb(7 84 72 / 0%) 100%
    );
}

.book-cta__container {
  position: relative;

  z-index: 2;

  display: flex;

  justify-content: space-between;
  align-items: center;

  gap: 1.5rem;

  min-height: 148px;

  padding-block: 1.5rem;
}

.book-cta__copy {
  max-width: 640px;
}

.book-cta__label {
  color: rgb(255 255 255 / 78%);

  font-size: 0.72rem;
  font-weight: var(--weight-semibold);

  letter-spacing: 0.08em;

  text-transform: uppercase;
}

.book-cta__title {
  margin-top: 0.35rem;

  color: var(--color-white);

  font-size:
    clamp(
      1.45rem,
      2.2vw,
      1.85rem
    );

  font-weight: var(--weight-semibold);

  line-height: 1.15;

  letter-spacing: -0.04em;
}

.book-cta__description {
  margin-top: 0.4rem;

  color: rgb(255 255 255 / 86%);

  font-size: 0.95rem;

  line-height: 1.45;
}

.book-cta__actions {
  display: flex;

  flex-wrap: wrap;

  gap: 0.75rem;

  flex: 0 0 auto;

  margin-right:
    clamp(
      0rem,
      8vw,
      6rem
    );
}

.book-cta__button {
  flex: 0 0 auto;
}

.book-cta :deep(.book-cta__button) {
  min-height: 48px;

  padding-inline: 1.15rem;

  white-space: nowrap;
}

@media (max-width: 860px) {
  .book-cta {
    display: flex;

    flex-direction: column;
  }

  .book-cta__container {
    order: 1;

    flex-direction: column;

    align-items: flex-start;
  }

  .book-cta__actions {
    margin-right: 0;
  }

  .book-cta__button {
    margin-right: 0;
  }

  .book-cta__visual {
    position: relative;

    order: 2;

    width: 100%;
    height: 190px;
  }

  .book-cta__visual::before {
    background:
      linear-gradient(
        180deg,
        var(--color-green-900) 0%,
        rgb(7 84 72 / 0%) 48%
      );
  }
}
</style>
