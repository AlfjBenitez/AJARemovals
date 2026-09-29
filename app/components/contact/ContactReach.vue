<script setup lang="ts">
import {
  ArrowRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from '@lucide/vue'

import {
  contactAreas,
  contactDetails,
  contactImages,
  contactMoreAreas,
} from '~/data/contact'

const postcode = ref('')
const note = ref('')
const tone = ref<'success' | 'error' | ''>('')
const showAll = ref(false)

const areas = computed(() =>
  showAll.value
    ? [...contactAreas, ...contactMoreAreas]
    : contactAreas,
)

function checkAvailability() {
  const compact = postcode.value
    .trim()
    .toUpperCase()
    .replace(/\s+/g, '')

  const valid = /^[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2}$/.test(compact)

  if (!valid) {
    tone.value = 'error'
    note.value = compact
      ? 'Enter a valid UK postcode, for example SW1A 1AA.'
      : 'Enter your postcode to check availability.'
    return
  }

  const formatted = `${compact.slice(0, -3)} ${compact.slice(-3)}`

  postcode.value = formatted
  tone.value = 'success'
  note.value = `We cover ${formatted}. Send a message or book a clean and we’ll confirm your visit.`
}
</script>

<template>
  <div class="contact-reach">
    <h2>Other ways to reach us</h2>

    <p class="contact-reach__intro">
      Choose the option that works best for you.
    </p>

    <ul class="contact-reach__cards">
      <li>
        <a :href="contactDetails.phoneHref">
          <span class="contact-reach__icon">
            <Phone
              :size="18"
              :stroke-width="1.75"
            />
          </span>

          <span>
            <strong>Call us</strong>
            <span>{{ contactDetails.phone }}</span>
            <span>{{ contactDetails.hours }}</span>
          </span>
        </a>
      </li>

      <li>
        <a :href="`mailto:${contactDetails.email}`">
          <span class="contact-reach__icon">
            <Mail
              :size="18"
              :stroke-width="1.75"
            />
          </span>

          <span>
            <strong>Email us</strong>
            <span>{{ contactDetails.email }}</span>
            <span>{{ contactDetails.emailNote }}</span>
          </span>
        </a>
      </li>

      <li>
        <a
          :href="contactDetails.whatsappHref"
          target="_blank"
          rel="noreferrer"
        >
          <span class="contact-reach__icon">
            <MessageCircle
              :size="18"
              :stroke-width="1.75"
            />
          </span>

          <span>
            <strong>WhatsApp</strong>
            <span>{{ contactDetails.whatsapp }}</span>
            <span>{{ contactDetails.whatsappNote }}</span>
          </span>
        </a>
      </li>

      <li>
        <span class="contact-reach__static">
          <span class="contact-reach__icon">
            <MapPin
              :size="18"
              :stroke-width="1.75"
            />
          </span>

          <span>
            <strong>Our location</strong>
            <span>{{ contactDetails.location }}</span>
            <span>{{ contactDetails.locationNote }}</span>
          </span>
        </span>
      </li>
    </ul>

    <div class="contact-areas">
      <div class="contact-areas__copy">
        <h3>Areas we cover</h3>

        <p>
          We provide cleaning services across London and surrounding areas.
          Enter your postcode to check if we cover your area.
        </p>

        <form @submit.prevent="checkAvailability">
          <label>
            <MapPin
              :size="16"
              :stroke-width="1.75"
              aria-hidden="true"
            />

            <input
              v-model="postcode"
              name="coverage-postcode"
              autocomplete="postal-code"
              placeholder="Enter your postcode"
              aria-label="Postcode"
            >
          </label>

          <AppButton
            type="submit"
            size="md"
          >
            Check availability

            <ArrowRight
              :size="16"
              :stroke-width="2"
            />
          </AppButton>
        </form>

        <p
          v-if="note"
          class="contact-areas__note"
          :class="`contact-areas__note--${tone}`"
          role="status"
        >
          {{ note }}
        </p>
      </div>

      <img
        :src="contactImages.map"
        :alt="contactImages.mapAlt"
      >

      <div class="contact-areas__list">
        <h3>
          <MapPin
            :size="14"
            :stroke-width="1.75"
          />
          Popular areas
        </h3>

        <ul>
          <li
            v-for="area in areas"
            :key="area"
          >
            <MapPin
              :size="13"
              :stroke-width="1.75"
            />
            {{ area }}
          </li>
        </ul>

        <button
          type="button"
          :aria-expanded="showAll"
          @click="showAll = !showAll"
        >
          {{ showAll ? 'Show fewer areas' : 'See all areas' }}

          <ArrowRight
            :size="14"
            :stroke-width="2"
          />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.contact-reach h2,
.contact-areas h3 {
  color: var(--color-navy-950);

  font-weight: var(--weight-semibold);

  letter-spacing: -0.03em;
}

.contact-reach > h2 {
  font-size: 1.35rem;
}

.contact-reach__intro {
  margin-top: 0.3rem;

  color: var(--color-neutral-600);

  font-size: 0.92rem;
}

.contact-reach__cards {
  display: grid;

  grid-template-columns:
    repeat(
      2,
      minmax(0, 1fr)
    );

  gap: 0.7rem;

  margin-top: 0.9rem;
}

.contact-reach__cards a,
.contact-reach__static {
  display: flex;

  align-items: flex-start;

  gap: 0.65rem;

  height: 100%;

  padding: 0.85rem;

  background: var(--color-white);

  border:
    1px solid
    rgb(7 27 44 / 8%);

  border-radius: 12px;
}

.contact-reach__icon {
  display: grid;

  place-items: center;

  width: 34px;
  height: 34px;

  flex: 0 0 auto;

  color: var(--color-green-700);

  background: var(--color-green-100);

  border-radius: var(--radius-pill);
}

.contact-reach__cards strong,
.contact-reach__cards span span {
  display: block;
}

.contact-reach__cards strong {
  color: var(--color-navy-950);

  font-size: 0.88rem;
}

.contact-reach__cards span span {
  margin-top: 0.08rem;

  color: var(--color-neutral-600);

  font-size: 0.74rem;

  line-height: 1.35;
}

.contact-areas {
  display: grid;

  grid-template-columns:
    minmax(0, 1.1fr)
    minmax(120px, 0.7fr)
    minmax(140px, 0.8fr);

  gap: 0.9rem;

  margin-top: 0.9rem;

  padding: 1rem;

  background: var(--color-green-50);

  border-radius: 16px;
}

.contact-areas__copy h3,
.contact-areas__list h3 {
  font-size: 1rem;
}

.contact-areas__copy p {
  margin-top: 0.35rem;

  color: var(--color-neutral-700);

  font-size: 0.82rem;

  line-height: 1.45;
}

.contact-areas form {
  display: grid;

  gap: 0.55rem;

  margin-top: 0.75rem;
}

.contact-areas label {
  display: flex;

  align-items: center;

  gap: 0.4rem;

  min-height: 44px;

  padding-inline: 0.7rem;

  color: var(--color-green-700);

  background: var(--color-white);

  border:
    1px solid
    var(--color-neutral-300);

  border-radius: 10px;
}

.contact-areas input {
  width: 100%;

  min-height: 42px;

  color: var(--color-navy-950);

  font: inherit;
  font-size: 0.9rem;

  border: 0;
}

.contact-areas input:focus {
  outline: none;
}

.contact-areas img {
  width: 100%;

  align-self: center;
}

.contact-areas__list h3,
.contact-areas__list li,
.contact-areas__list button {
  display: flex;

  align-items: center;

  gap: 0.35rem;
}

.contact-areas__list ul {
  display: grid;

  gap: 0.35rem;

  margin-top: 0.55rem;
}

.contact-areas__list li {
  color: var(--color-neutral-700);

  font-size: 0.82rem;
}

.contact-areas__list svg {
  color: var(--color-green-700);
}

.contact-areas__list button {
  margin-top: 0.65rem;

  padding: 0;

  color: var(--color-green-800);

  font: inherit;
  font-size: 0.82rem;
  font-weight: var(--weight-semibold);

  background: transparent;

  border: 0;

  cursor: pointer;
}

.contact-areas__note {
  margin-top: 0.55rem;

  font-size: 0.8rem;

  line-height: 1.4;
}

.contact-areas__note--success {
  color: var(--color-green-800);
}

.contact-areas__note--error {
  color: var(--color-green-950);
}

@media (max-width: 1100px) {
  .contact-areas {
    grid-template-columns: 1fr;
  }

  .contact-areas img {
    max-width: 220px;
  }
}
</style>
