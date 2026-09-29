<script setup lang="ts">
import {
  ArrowLeft,
  ArrowRight,
} from '@lucide/vue'
</script>

<template>
  <section class="home-results">
    <PageContainer>
      <div class="home-results__layout">
        <BeforeAfterComparison
          before="/images/home/results/before.png"
          after="/images/home/results/after.png"
          before-alt="Kitchen before professional cleaning"
          after-alt="Kitchen after professional cleaning"
        />

        <div class="home-results__content">
          <div class="home-results__copy">
            <AppBadge>
              Real Results
            </AppBadge>

            <h2 class="home-results__title">
              See the difference
            </h2>

            <p class="home-results__description">
              Our professional cleaning leaves every space
              looking, feeling and smelling fresh.
            </p>
          </div>

          <div class="home-results__footer">
            <div
              class="home-results__carousel"
              aria-label="Result gallery controls"
            >
              <button
                class="carousel-button"
                type="button"
                aria-label="Previous result"
              >
                <ArrowLeft
                  :size="17"
                  :stroke-width="1.8"
                />
              </button>

              <div
                class="carousel-dots"
                aria-hidden="true"
              >
                <span
                  class="
                    carousel-dot
                    carousel-dot--active
                  "
                />

                <span class="carousel-dot" />
                <span class="carousel-dot" />
              </div>

              <button
                class="carousel-button"
                type="button"
                aria-label="Next result"
              >
                <ArrowRight
                  :size="17"
                  :stroke-width="1.8"
                />
              </button>
            </div>

            <AppButton
              to="/book"
              variant="outline"
              size="md"
              class="home-results__cta"
            >
              Book Your Clean

              <ArrowRight
                :size="16"
                :stroke-width="2"
              />
            </AppButton>
          </div>
        </div>
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.home-results {
  padding:
    0
    0
    clamp(
      2rem,
      3vw,
      3rem
    );

  background: var(--color-white);
}

.home-results__layout {
  display: grid;

  grid-template-columns:
    minmax(0, 1.08fr)
    minmax(0, 0.92fr);

  align-items: stretch;

  gap:
    clamp(
      3rem,
      4.5vw,
      5rem
    );
}

.home-results__content {
  display: flex;

  flex-direction: column;
  justify-content: space-between;

  min-width: 0;

  padding:
    clamp(
      0.65rem,
      0.9vw,
      0.9rem
    )
    0;
}

.home-results__copy {
  display: flex;

  flex-direction: column;
  align-items: flex-start;
}

.home-results__title {
  margin-top: 0.45rem;

  color: var(--color-navy-950);

  font-size:
    clamp(
      1.9rem,
      2.8vw,
      2.5rem
    );

  font-weight: var(--weight-semibold);

  line-height: 1.04;

  letter-spacing: -0.045em;
}

.home-results__description {
  max-width: 460px;

  margin-top: 0.55rem;

  color: var(--color-neutral-600);

  font-size:
    clamp(
      0.9rem,
      1.1vw,
      0.98rem
    );

  line-height: 1.5;
}

.home-results__footer {
  display: flex;

  justify-content: space-between;
  align-items: center;

  gap: 2rem;
}

.home-results__carousel {
  display: flex;

  align-items: center;

  gap: 1rem;
}

.carousel-button {
  display: grid;

  place-items: center;

  width: 36px;
  height: 36px;

  padding: 0;

  color: var(--color-navy-900);

  background: var(--color-neutral-50);

  border:
    1px solid
    rgb(7 27 44 / 5%);

  border-radius:
    var(--radius-pill);

  cursor: pointer;

  transition:
    background-color var(--transition-fast),
    transform var(--transition-fast);
}

.carousel-button:hover {
  background:
    var(--color-green-100);

  transform: translateY(-1px);
}

.carousel-button:focus-visible {
  outline:
    3px solid
    var(--color-green-200);

  outline-offset: 2px;
}

.carousel-dots {
  display: flex;

  align-items: center;

  gap: 0.6rem;
}

.carousel-dot {
  width: 7px;
  height: 7px;

  background: var(--color-neutral-300);

  border-radius:
    var(--radius-pill);
}

.carousel-dot--active {
  background: var(--color-green-900);
}

.home-results__cta {
  min-height: 42px;

  padding-inline: 1.25rem;

  white-space: nowrap;
}

@media (max-width: 900px) {
  .home-results {
    padding-bottom: 3rem;
  }

  .home-results__layout {
    grid-template-columns: 1fr;

    gap: 2rem;
  }

  .home-results__content {
    gap: 2.5rem;

    padding: 0;
  }
}

@media (max-width: 560px) {
  .home-results__footer {
    flex-direction: column;

    align-items: flex-start;

    gap: 1.5rem;
  }
}
</style>
