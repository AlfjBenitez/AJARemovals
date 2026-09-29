<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'

import { enquiryStarters } from '~/data/contact'
import { services } from '~/data/services'

const route = useRoute()

const name = ref('')
const email = ref('')
const phone = ref('')
const postcode = ref('')
const service = ref('')
const date = ref('')
const message = ref('')
const consent = ref(false)
const error = ref('')
const sent = ref(false)

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function isPostcode(value: string) {
  return /^[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2}$/.test(
    value.trim().toUpperCase().replace(/\s+/g, ''),
  )
}

watch(
  () => route.query.topic,
  (topic) => {
    if (typeof topic !== 'string' || !enquiryStarters[topic] || message.value)
      return

    message.value = enquiryStarters[topic]
  },
  { immediate: true },
)

function submit() {
  if (name.value.trim().length < 2) {
    error.value = 'Enter your name.'
    return
  }

  if (!isEmail(email.value.trim())) {
    error.value = 'Enter a valid email address.'
    return
  }

  if (postcode.value.trim() && !isPostcode(postcode.value)) {
    error.value = 'Enter a valid UK postcode, for example SW6 2AA.'
    return
  }

  if (!consent.value) {
    error.value = 'Please agree to be contacted about your enquiry.'
    return
  }

  sent.value = true
  error.value = ''
}

function reset() {
  name.value = ''
  email.value = ''
  phone.value = ''
  postcode.value = ''
  service.value = ''
  date.value = ''
  message.value = ''
  consent.value = false
  sent.value = false
}
</script>

<template>
  <div
    id="contact-form"
    class="contact-form"
  >
    <AppBadge>
      Send us a message
    </AppBadge>

    <h2>Get in touch</h2>

    <p class="contact-form__intro">
      Fill in the form and we’ll get back to you as soon as possible.
    </p>

    <div
      v-if="sent"
      class="contact-form__done"
      role="status"
    >
      <h3>Thanks {{ name.trim() }}. We’ve got your message.</h3>

      <p>
        We’ll reply to {{ email.trim() }} as soon as we can.
      </p>

      <AppButton
        variant="outline"
        @click="reset"
      >
        Send another message
      </AppButton>
    </div>

    <form
      v-else
      @submit.prevent="submit"
    >
      <p
        v-if="error"
        class="contact-form__error"
        role="alert"
      >
        {{ error }}
      </p>

      <div class="contact-form__grid">
        <label>
          <span>Full name *</span>

          <input
            v-model="name"
            name="name"
            autocomplete="name"
            placeholder="Your name"
            required
            @input="error = ''"
          >
        </label>

        <label>
          <span>Email address *</span>

          <input
            v-model="email"
            type="email"
            name="email"
            autocomplete="email"
            placeholder="you@example.com"
            required
            @input="error = ''"
          >
        </label>

        <label>
          <span>Phone number</span>

          <span class="contact-form__phone">
            <span aria-hidden="true">🇬🇧</span>

            <input
              v-model="phone"
              type="tel"
              name="phone"
              autocomplete="tel"
              placeholder="+44 7700 123456"
            >
          </span>
        </label>

        <label>
          <span>Postcode</span>

          <input
            v-model="postcode"
            name="postcode"
            autocomplete="postal-code"
            placeholder="e.g. SW6 2AA"
            @input="error = ''"
          >
        </label>

        <label>
          <span>Service of interest</span>

          <select
            v-model="service"
            name="service"
          >
            <option value="">
              Select a service
            </option>

            <option
              v-for="item in services"
              :key="item.slug"
              :value="item.slug"
            >
              {{ item.title }}
            </option>
          </select>
        </label>

        <label>
          <span>Preferred date (optional)</span>

          <input
            v-model="date"
            type="date"
            name="date"
          >
        </label>

        <label class="contact-form__wide">
          <span>Message (optional)</span>

          <textarea
            v-model="message"
            name="message"
            rows="4"
            placeholder="Tell us about your cleaning needs, property details or any questions…"
          />
        </label>
      </div>

      <label class="contact-form__check">
        <input
          v-model="consent"
          type="checkbox"
          name="consent"
          @change="error = ''"
        >

        <span>
          I agree to be contacted about my enquiry. (You can opt out at any time.)
        </span>
      </label>

      <AppButton
        type="submit"
        class="contact-form__submit"
      >
        Send Message

        <ArrowRight
          :size="16"
          :stroke-width="2"
        />
      </AppButton>
    </form>
  </div>
</template>

<style scoped>
.contact-form h2 {
  margin-top: 0.7rem;

  color: var(--color-navy-950);

  font-size:
    clamp(
      1.7rem,
      2.2vw,
      2rem
    );

  font-weight: var(--weight-semibold);

  letter-spacing: -0.04em;
}

.contact-form__intro {
  margin-top: 0.4rem;

  color: var(--color-neutral-600);

  font-size: 0.95rem;
}

.contact-form__error {
  margin-top: 0.9rem;

  padding: 0.7rem 0.85rem;

  color: var(--color-green-950);

  font-size: 0.9rem;
  font-weight: var(--weight-semibold);

  background: var(--color-green-50);

  border:
    1px solid
    var(--color-green-200);

  border-radius: 10px;
}

.contact-form__grid {
  display: grid;

  grid-template-columns:
    repeat(
      2,
      minmax(0, 1fr)
    );

  gap: 0.85rem;

  margin-top: 1.1rem;
}

.contact-form label {
  display: grid;

  gap: 0.35rem;

  min-width: 0;
}

.contact-form {
  scroll-margin-top: 1rem;
}

.contact-form label > span:first-child {
  color: var(--color-navy-950);

  font-size: 0.82rem;
  font-weight: var(--weight-semibold);
}

.contact-form input,
.contact-form select,
.contact-form textarea {
  width: 100%;

  min-height: 46px;

  padding: 0.7rem 0.8rem;

  color: var(--color-navy-950);

  font: inherit;
  font-size: 0.95rem;

  background: var(--color-white);

  border:
    1px solid
    var(--color-neutral-300);

  border-radius: 10px;
}

.contact-form textarea {
  min-height: 120px;

  resize: vertical;
}

.contact-form input:focus,
.contact-form select:focus,
.contact-form textarea:focus {
  outline:
    3px solid
    var(--color-green-200);

  outline-offset: 1px;
}

.contact-form__phone {
  display: flex;

  align-items: center;

  min-height: 46px;

  padding-left: 0.75rem;

  background: var(--color-white);

  border:
    1px solid
    var(--color-neutral-300);

  border-radius: 10px;
}

.contact-form__phone input {
  min-height: 44px;

  border: 0;
}

.contact-form__phone input:focus {
  outline: none;
}

.contact-form__wide {
  grid-column: 1 / -1;
}

.contact-form label.contact-form__check {
  display: flex;

  align-items: flex-start;

  grid-column: auto;

  gap: 0.55rem;

  margin-top: 0.95rem;

  color: var(--color-neutral-700);

  font-size: 0.84rem;
  font-weight: var(--weight-medium);

  cursor: pointer;
}

.contact-form__check input {
  width: 16px;
  height: 16px;

  margin-top: 0.15rem;

  accent-color: var(--color-green-700);
}

.contact-form__submit {
  margin-top: 1rem;
}

.contact-form :deep(.contact-form__submit) {
  min-height: 48px;

  padding-inline: 1.2rem;
}

.contact-form__done {
  margin-top: 1.1rem;

  padding: 1.1rem;

  background: var(--color-green-50);

  border:
    1px solid
    var(--color-green-200);

  border-radius: 12px;
}

.contact-form__done h3 {
  color: var(--color-navy-950);

  font-size: 1.15rem;
}

.contact-form__done p {
  margin:
    0.4rem
    0
    0.9rem;

  color: var(--color-neutral-700);
}

@media (max-width: 700px) {
  .contact-form__grid {
    grid-template-columns: 1fr;
  }
}
</style>
