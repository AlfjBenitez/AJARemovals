<script setup lang="ts">
import { ArrowRight, MapPin } from '@lucide/vue'

import {
  aboutImages,
  moreAreas,
  popularAreas,
} from '~/data/about'

const postcode = ref('')
const message = ref('')
const tone = ref<'success' | 'error' | ''>('')
const showAll = ref(false)

const areas = computed(() =>
  showAll.value
    ? [...popularAreas, ...moreAreas]
    : popularAreas,
)

function checkAvailability() {
  const compact = postcode.value
    .trim()
    .toUpperCase()
    .replace(/\s+/g, '')

  const valid = /^[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2}$/.test(compact)

  if (!valid) {
    tone.value = 'error'
    message.value = compact
      ? 'Enter a valid UK postcode, for example SW1A 1AA.'
      : 'Enter your postcode to check availability.'
    return
  }

  const formatted = `${compact.slice(0, -3)} ${compact.slice(-3)}`

  postcode.value = formatted
  tone.value = 'success'
  message.value = `We cover ${formatted}. Book a clean or request a quote and we’ll confirm your visit.`
}
</script>

<template>
  <section
    id="areas"
    class="about-coverage"
    aria-labelledby="about-coverage-title"
  >
    <PageContainer class="about-coverage__layout">
      <div class="about-coverage__copy">
        <AppBadge>
          Areas we cover
        </AppBadge>

        <h2
          id="about-coverage-title"
          class="about-coverage__title"
        >
          Serving homes and businesses across the UK.
        </h2>

        <p class="about-coverage__description">
          We provide cleaning services in major cities and
          surrounding areas across the UK. Enter your postcode
          to check availability in your area.
        </p>

        <form
          class="coverage-form"
          @submit.prevent="checkAvailability"
        >
          <label class="coverage-form__field">
            <MapPin
              :size="18"
              :stroke-width="1.75"
              aria-hidden="true"
            />

            <input
              v-model="postcode"
              name="postcode"
              type="text"
              inputmode="text"
              autocomplete="postal-code"
              placeholder="Enter your postcode"
              aria-label="Postcode"
            >
          </label>

          <AppButton
            type="submit"
            size="md"
            class="coverage-form__submit"
          >
            Check availability

            <ArrowRight
              :size="16"
              :stroke-width="2"
            />
          </AppButton>
        </form>

        <p
          v-if="message"
          class="coverage-form__message"
          :class="`coverage-form__message--${tone}`"
          role="status"
        >
          {{ message }}
        </p>
      </div>

      <div class="about-coverage__map">
        <img
          :src="aboutImages.map"
          :alt="aboutImages.mapAlt"
        >
      </div>

      <div class="about-coverage__areas">
        <h3 class="about-coverage__areas-title">
          <MapPin
            :size="16"
            :stroke-width="1.75"
            aria-hidden="true"
          />
          Popular areas
        </h3>

        <ul>
          <li
            v-for="area in areas"
            :key="area"
          >
            <MapPin
              :size="14"
              :stroke-width="1.75"
              aria-hidden="true"
            />
            {{ area }}
          </li>
        </ul>

        <button
          class="about-coverage__more"
          type="button"
          :aria-expanded="showAll"
          @click="showAll = !showAll"
        >
          {{ showAll ? 'Show fewer areas' : 'See all areas' }}

          <ArrowRight
            :size="15"
            :stroke-width="2"
          />
        </button>
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.about-coverage {
  background: var(--color-white);
}

.about-coverage__layout {
  display: grid;

  grid-template-columns:
    minmax(280px, 1.05fr)
    minmax(180px, 0.7fr)
    minmax(160px, 0.55fr);

  align-items: center;

  gap:
    clamp(
      1.5rem,
      3vw,
      3rem
    );

  padding-block:
    clamp(
      2.75rem,
      4.2vw,
      4.25rem
    );
}

.about-coverage__copy {
  min-width: 0;
}

.about-coverage__title {
  max-width: 16ch;

  margin-top: 0.6rem;

  color: var(--color-navy-950);

  font-size:
    clamp(
      1.9rem,
      2.8vw,
      2.5rem
    );

  font-weight: var(--weight-semibold);

  line-height: 1.08;

  letter-spacing: -0.045em;
}

.about-coverage__description {
  max-width: 460px;

  margin-top: 0.75rem;

  color: var(--color-neutral-700);

  font-size: 0.95rem;

  line-height: 1.55;
}

.coverage-form {
  display: flex;

  flex-wrap: wrap;

  align-items: center;

  gap: 0.75rem;

  margin-top: 1.25rem;
}

.coverage-form__field {
  display: flex;

  align-items: center;

  gap: 0.55rem;

  min-width: min(100%, 250px);

  min-height: 48px;

  padding-inline: 0.9rem;

  color: var(--color-green-700);

  background: var(--color-white);

  border:
    1px solid
    var(--color-border);

  border-radius: var(--radius-md);
}

.coverage-form__field:focus-within {
  border-color: var(--color-green-600);

  outline:
    3px solid
    var(--color-green-200);

  outline-offset: 2px;
}

.coverage-form__field input {
  width: 100%;

  min-width: 0;

  padding: 0;

  color: var(--color-navy-950);

  background: transparent;

  border: 0;
}

.coverage-form__field input::placeholder {
  color: var(--color-neutral-500);
}

.coverage-form__field input:focus {
  outline: none;
}

.coverage-form__submit {
  min-height: 48px;

  padding-inline: 1.1rem;

  white-space: nowrap;
}

.coverage-form__message {
  max-width: 460px;

  margin-top: 0.75rem;

  font-size: 0.875rem;

  line-height: 1.45;
}

.coverage-form__message--success {
  color: var(--color-green-800);
}

.coverage-form__message--error {
  color: var(--color-navy-950);
}

.about-coverage__map {
  display: grid;

  place-items: center;

  width: 100%;

  max-width: 280px;

  aspect-ratio: 1;

  margin-inline: auto;

  background:
    radial-gradient(
      circle,
      var(--color-green-100) 0 58%,
      transparent 59%
    );
}

.about-coverage__map img {
  width: 78%;

  height: auto;
}

.about-coverage__areas-title {
  display: flex;

  align-items: center;

  gap: 0.4rem;

  color: var(--color-navy-950);

  font-size: 0.95rem;

  font-weight: var(--weight-semibold);

  letter-spacing: -0.02em;
}

.about-coverage__areas-title svg,
.about-coverage__areas li svg {
  flex: 0 0 auto;

  color: var(--color-green-700);
}

.about-coverage__areas ul {
  display: grid;

  gap: 0.55rem;

  margin-top: 0.85rem;
}

.about-coverage__areas li {
  display: flex;

  align-items: center;

  gap: 0.45rem;

  color: var(--color-neutral-700);

  font-size: 0.9rem;
}

.about-coverage__more {
  display: inline-flex;

  align-items: center;

  gap: 0.35rem;

  margin-top: 0.95rem;

  padding: 0;

  color: var(--color-green-800);

  font-size: 0.9rem;
  font-weight: var(--weight-semibold);

  background: transparent;

  cursor: pointer;
}

.about-coverage__more:hover {
  color: var(--color-green-900);
}

.about-coverage__more:focus-visible {
  outline:
    3px solid
    var(--color-green-200);

  outline-offset: 3px;

  border-radius: var(--radius-sm);
}

@media (max-width: 980px) {
  .about-coverage__layout {
    grid-template-columns: 1fr 1fr;
  }

  .about-coverage__copy {
    grid-column: 1 / -1;
  }
}

@media (max-width: 640px) {
  .about-coverage__layout {
    grid-template-columns: 1fr;
  }

  .coverage-form {
    flex-direction: column;

    align-items: stretch;
  }

  .coverage-form__submit {
    width: 100%;
  }
}
</style>
