<script setup lang="ts">
import {
  CalendarDays,
  Check,
  FilePen,
  Info,
  Lock,
  MapPin,
} from '@lucide/vue'

import { payBooking } from '~/data/pay'

const provider = ref<'stripe' | 'square'>('stripe')
const cardNumber = ref('')
const expiry = ref('')
const cvc = ref('')
const cardName = ref('')
const sameAddress = ref(true)
const formError = ref('')
const customOpen = ref(false)
const customInput = ref('')
const customAmount = ref<number | null>(null)
const paid = ref(false)
const reference = ref('')

const amountDue = computed(() =>
  customAmount.value ?? payBooking.amountDue,
)

const providerName = computed(() =>
  provider.value === 'stripe' ? 'Stripe' : 'Square',
)

const money = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
})

function formatMoney(value: number) {
  return money.format(value)
}

function digitsOnly(value: string) {
  return value.replace(/\D/g, '')
}

function onCardNumber(event: Event) {
  const digits = digitsOnly((event.target as HTMLInputElement).value).slice(0, 16)

  cardNumber.value = digits.replace(/(\d{4})(?=\d)/g, '$1 ').trim()
  formError.value = ''
}

function onExpiry(event: Event) {
  const digits = digitsOnly((event.target as HTMLInputElement).value).slice(0, 4)

  expiry.value = digits.length > 2
    ? `${digits.slice(0, 2)} / ${digits.slice(2)}`
    : digits

  formError.value = ''
}

function onCvc(event: Event) {
  cvc.value = digitsOnly((event.target as HTMLInputElement).value).slice(0, 4)
  formError.value = ''
}

function expiryIsValid(value: string) {
  const match = value.match(/^(\d{2})\s*\/\s*(\d{2})$/)

  if (!match)
    return false

  const month = Number(match[1])
  const year = 2000 + Number(match[2])

  if (month < 1 || month > 12)
    return false

  const now = new Date()
  const end = new Date(year, month, 1)

  return end > now
}

function applyCustom() {
  const value = Number(customInput.value)

  if (!Number.isFinite(value) || value <= 0) {
    formError.value = 'Enter an amount greater than zero.'
    return
  }

  customAmount.value = Math.round(value * 100) / 100
  customOpen.value = false
  formError.value = ''
}

function pay() {
  const cardDigits = digitsOnly(cardNumber.value)

  if (cardDigits.length < 15 || cardDigits.length > 16) {
    formError.value = 'Enter a valid card number.'
    return
  }

  if (!expiryIsValid(expiry.value)) {
    formError.value = 'Enter a valid expiry date.'
    return
  }

  if (digitsOnly(cvc.value).length < 3) {
    formError.value = 'Enter the security code.'
    return
  }

  if (cardName.value.trim().length < 2) {
    formError.value = 'Enter the name on the card.'
    return
  }

  cardNumber.value = ''
  expiry.value = ''
  cvc.value = ''
  cardName.value = ''
  reference.value = `AJA-${Date.now().toString().slice(-6)}`
  paid.value = true
  formError.value = ''

  document.getElementById('pay-checkout')?.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  })
}
</script>

<template>
  <section
    id="pay-checkout"
    class="pay-checkout"
  >
    <PageContainer class="pay-checkout__layout">
      <div class="pay-checkout__main">
        <ol
          class="pay-steps"
          aria-label="Payment progress"
        >
          <li
            class="pay-steps__step"
            :class="{ 'pay-steps__step--current': !paid, 'pay-steps__step--complete': paid }"
            :aria-current="!paid ? 'step' : undefined"
          >
            <span class="pay-steps__number">1</span>

            <span>
              <strong>Payment</strong>
              <span>Complete your payment</span>
            </span>
          </li>

          <li
            class="pay-steps__step"
            :class="{ 'pay-steps__step--current': paid }"
            :aria-current="paid ? 'step' : undefined"
          >
            <span class="pay-steps__number">2</span>

            <span>
              <strong>Confirmation</strong>
              <span>Receive instant confirmation</span>
            </span>
          </li>
        </ol>

        <div
          v-if="paid"
          class="pay-done"
        >
          <span class="pay-done__mark">
            <Check
              :size="22"
              :stroke-width="2.2"
            />
          </span>

          <p class="pay-done__kicker">
            Payment confirmed
          </p>

          <h2
            id="pay-step-title"
            class="pay-done__title"
            tabindex="-1"
          >
            Your booking is confirmed.
          </h2>

          <p class="pay-done__copy">
            Reference {{ reference }}. A receipt for
            {{ formatMoney(amountDue) }} is on its way, paid with
            {{ providerName }}. Your {{ payBooking.service.toLowerCase() }}
            is set for {{ payBooking.when }} at {{ payBooking.where }}.
            Card details are not stored.
          </p>

          <AppButton to="/">
            Back to home
          </AppButton>
        </div>

        <form
          v-else
          class="pay-form"
          @submit.prevent="pay"
        >
          <h2 id="pay-step-title">
            Choose a payment method
          </h2>

          <div
            class="pay-methods"
            role="radiogroup"
            aria-label="Payment method"
          >
            <button
              type="button"
              class="pay-method"
              :class="{ 'pay-method--selected': provider === 'stripe' }"
              role="radio"
              :aria-checked="provider === 'stripe'"
              @click="provider = 'stripe'"
            >
              <span class="pay-method__radio" />

              <span class="pay-method__copy">
                <strong>Pay with Stripe</strong>
                <span>Card, Apple Pay, Google Pay and more</span>
              </span>

              <span class="pay-method__brand pay-method__brand--stripe">
                stripe
              </span>
            </button>

            <button
              type="button"
              class="pay-method"
              :class="{ 'pay-method--selected': provider === 'square' }"
              role="radio"
              :aria-checked="provider === 'square'"
              @click="provider = 'square'"
            >
              <span class="pay-method__radio" />

              <span class="pay-method__copy">
                <strong>Pay with Square</strong>
                <span>Card and digital wallets</span>
              </span>

              <span class="pay-method__brand pay-method__brand--square">
                <span aria-hidden="true" />
                Square
              </span>
            </button>
          </div>

          <div class="pay-form__card-head">
            <h3>Card details</h3>

            <p>
              <Lock
                :size="14"
                :stroke-width="1.8"
              />
              Secure and encrypted by {{ providerName }}
            </p>
          </div>

          <p
            v-if="formError"
            class="pay-form__error"
            role="alert"
          >
            {{ formError }}
          </p>

          <label class="pay-field">
            <span>Card number</span>

            <span class="pay-field__control">
              <input
                :value="cardNumber"
                name="cc-number"
                inputmode="numeric"
                autocomplete="cc-number"
                placeholder="1234 5678 9012 3456"
                @input="onCardNumber"
              >

              <span
                class="card-marks"
                aria-hidden="true"
              >
                <span>VISA</span>
                <span>MC</span>
                <span>AMEX</span>
              </span>
            </span>
          </label>

          <div class="pay-form__row">
            <label class="pay-field">
              <span>MM / YY</span>

              <input
                :value="expiry"
                name="cc-exp"
                inputmode="numeric"
                autocomplete="cc-exp"
                placeholder="MM / YY"
                @input="onExpiry"
              >
            </label>

            <label class="pay-field">
              <span>CVC</span>

              <input
                :value="cvc"
                name="cc-csc"
                inputmode="numeric"
                autocomplete="cc-csc"
                placeholder="123"
                @input="onCvc"
              >
            </label>
          </div>

          <label class="pay-field">
            <span>Name on card</span>

            <input
              v-model="cardName"
              name="cc-name"
              autocomplete="cc-name"
              placeholder="Name on card"
              @input="formError = ''"
            >
          </label>

          <label class="pay-check">
            <input
              v-model="sameAddress"
              type="checkbox"
            >

            <span>Billing address is the same as the property address</span>
          </label>

          <AppButton
            type="submit"
            class="pay-form__submit"
          >
            <Lock
              :size="16"
              :stroke-width="2"
            />

            Pay {{ formatMoney(amountDue) }}
          </AppButton>

          <p class="pay-form__legal">
            By completing this payment, you agree to our
            <NuxtLink to="/policies#terms">Terms of Service</NuxtLink>,
            <NuxtLink to="/policies#refunds">Refund Policy</NuxtLink>
            and
            <NuxtLink to="/policies#privacy">Privacy Policy</NuxtLink>.
          </p>
        </form>
      </div>

      <aside class="pay-summary">
        <div class="pay-summary__card">
          <div class="pay-summary__head">
            <h2>Booking summary</h2>

            <NuxtLink to="/book">
              <FilePen
                :size="14"
                :stroke-width="1.8"
              />
              Edit booking
            </NuxtLink>
          </div>

          <div class="pay-summary__service">
            <img
              :src="payBooking.image"
              :alt="payBooking.imageAlt"
            >

            <div>
              <strong>{{ payBooking.service }}</strong>
              <span>{{ payBooking.property }}</span>

              <span>
                <CalendarDays
                  :size="13"
                  :stroke-width="1.8"
                />
                {{ payBooking.when }}
              </span>

              <span>
                <MapPin
                  :size="13"
                  :stroke-width="1.8"
                />
                {{ payBooking.where }}
              </span>
            </div>
          </div>

          <dl class="pay-summary__lines">
            <div
              v-for="line in payBooking.lines"
              :key="line.label"
            >
              <dt>{{ line.label }}</dt>
              <dd>{{ formatMoney(line.amount) }}</dd>
            </div>

            <div>
              <dt>Total</dt>
              <dd>{{ formatMoney(payBooking.total) }}</dd>
            </div>

            <div class="pay-summary__deposit">
              <dt>Deposit already paid</dt>
              <dd>−{{ formatMoney(payBooking.deposit) }}</dd>
            </div>

            <div class="pay-summary__due">
              <dt>Amount due now</dt>
              <dd>{{ formatMoney(amountDue) }}</dd>
            </div>
          </dl>

          <p
            v-if="customAmount"
            class="pay-summary__custom-note"
          >
            Custom amount applied.
          </p>

          <p class="pay-summary__note">
            <Info
              :size="16"
              :stroke-width="1.8"
            />

            <span>
              You will receive a confirmation email once payment is
              successful, including your booking details.
            </span>
          </p>
        </div>

        <div class="pay-custom">
          <h2>
            <FilePen
              :size="16"
              :stroke-width="1.8"
            />
            Need to pay a different amount?
          </h2>

          <p>
            If you have an invoice or need to make a custom payment,
            you can enter the amount manually.
          </p>

          <form
            v-if="customOpen"
            class="pay-custom__form"
            @submit.prevent="applyCustom"
          >
            <label>
              <span class="sr-only">Custom amount in pounds</span>

              <input
                v-model="customInput"
                type="number"
                min="1"
                step="0.01"
                inputmode="decimal"
                placeholder="125.00"
              >
            </label>

            <AppButton
              type="submit"
              size="sm"
            >
              Update amount
            </AppButton>
          </form>

          <button
            v-else
            type="button"
            class="pay-custom__link"
            @click="customOpen = true"
          >
            Enter a custom amount →
          </button>
        </div>
      </aside>
    </PageContainer>
  </section>
</template>

<style scoped>
.pay-checkout {
  scroll-margin-top: 1rem;

  background: var(--color-neutral-50);
}

.pay-checkout__layout {
  display: grid;

  grid-template-columns:
    minmax(0, 1.35fr)
    minmax(280px, 0.72fr);

  align-items: start;

  gap:
    clamp(
      1rem,
      1.8vw,
      1.5rem
    );

  padding-block:
    clamp(
      1.5rem,
      2.4vw,
      2.25rem
    );
}

.pay-steps {
  display: flex;

  gap: 1.5rem;

  margin-bottom: 1.15rem;
}

.pay-steps__step {
  display: flex;

  align-items: center;

  gap: 0.65rem;

  min-width: 0;
}

.pay-steps__step strong,
.pay-steps__step span span {
  display: block;
}

.pay-steps__step strong {
  color: var(--color-navy-950);

  font-size: 0.88rem;
}

.pay-steps__step span span {
  color: var(--color-neutral-600);

  font-size: 0.72rem;
}

.pay-steps__number {
  display: grid;

  place-items: center;

  width: 28px;
  height: 28px;

  flex: 0 0 auto;

  color: var(--color-neutral-600);

  font-size: 0.8rem;
  font-weight: var(--weight-semibold);

  background: var(--color-white);

  border:
    1px solid
    var(--color-neutral-300);

  border-radius: var(--radius-pill);
}

.pay-steps__step--current .pay-steps__number,
.pay-steps__step--complete .pay-steps__number {
  color: var(--color-white);

  background: var(--color-green-700);

  border-color: var(--color-green-700);
}

.pay-steps__step--current strong {
  color: var(--color-green-800);
}

.pay-form h2,
.pay-done__title {
  color: var(--color-navy-950);

  font-size:
    clamp(
      1.45rem,
      2vw,
      1.75rem
    );

  font-weight: var(--weight-semibold);

  letter-spacing: -0.035em;
}

.pay-methods {
  display: grid;

  grid-template-columns:
    repeat(
      2,
      minmax(0, 1fr)
    );

  gap: 0.75rem;

  margin-top: 0.9rem;
}

.pay-method {
  display: flex;

  align-items: center;

  gap: 0.7rem;

  min-height: 78px;

  padding: 0.85rem;

  text-align: left;

  background: var(--color-white);

  border:
    2px solid
    rgb(7 27 44 / 8%);

  border-radius: 12px;

  cursor: pointer;
}

.pay-method--selected {
  border-color: var(--color-green-700);
}

.pay-method__radio {
  width: 18px;
  height: 18px;

  flex: 0 0 auto;

  background: var(--color-white);

  border:
    2px solid
    var(--color-neutral-300);

  border-radius: var(--radius-pill);
}

.pay-method--selected .pay-method__radio {
  background:
    radial-gradient(
      circle,
      var(--color-white) 0 4px,
      var(--color-green-700) 5px
    );

  border-color: var(--color-green-700);
}

.pay-method__copy {
  min-width: 0;

  flex: 1;
}

.pay-method__copy strong,
.pay-method__copy span {
  display: block;
}

.pay-method__copy strong {
  color: var(--color-navy-950);

  font-size: 0.9rem;
}

.pay-method__copy span {
  margin-top: 0.12rem;

  color: var(--color-neutral-600);

  font-size: 0.72rem;

  line-height: 1.3;
}

.pay-method__brand {
  flex: 0 0 auto;

  font-weight: var(--weight-bold);
}

.pay-method__brand--stripe {
  color: #635bff;

  font-size: 1.15rem;
  font-weight: var(--weight-bold);

  letter-spacing: -0.04em;
}

.pay-method__brand--square {
  display: inline-flex;

  align-items: center;

  gap: 0.3rem;

  color: var(--color-navy-950);

  font-size: 0.82rem;
}

.pay-method__brand--square span {
  width: 14px;
  height: 14px;

  border:
    2px solid
    currentColor;

  border-radius: 2px;
}

.pay-form__card-head {
  display: flex;

  justify-content: space-between;
  align-items: baseline;

  gap: 1rem;

  margin-top: 1.35rem;
}

.pay-form__card-head h3 {
  color: var(--color-navy-950);

  font-size: 1.05rem;
  font-weight: var(--weight-semibold);
}

.pay-form__card-head p {
  display: inline-flex;

  align-items: center;

  gap: 0.3rem;

  color: var(--color-neutral-600);

  font-size: 0.75rem;
}

.pay-form__error {
  margin-top: 0.8rem;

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

.pay-field {
  display: grid;

  gap: 0.35rem;

  margin-top: 0.8rem;
}

.pay-field > span,
.pay-field__control + span {
  color: var(--color-neutral-600);

  font-size: 0.78rem;
}

.pay-field input {
  width: 100%;

  min-height: 48px;

  padding: 0.7rem 0.85rem;

  color: var(--color-navy-950);

  font: inherit;
  font-size: 0.95rem;

  background: var(--color-white);

  border:
    1px solid
    var(--color-neutral-300);

  border-radius: 10px;
}

.pay-field input:focus {
  outline:
    3px solid
    var(--color-green-200);

  outline-offset: 1px;
}

.pay-field__control {
  position: relative;
}

.pay-field__control input {
  padding-right: 8.5rem;
}

.card-marks {
  position: absolute;

  top: 50%;
  right: 0.7rem;

  display: flex;

  gap: 0.25rem;

  transform: translateY(-50%);
}

.card-marks span {
  padding: 0.1rem 0.28rem;

  color: var(--color-navy-800);

  font-size: 0.58rem;
  font-weight: var(--weight-bold);

  letter-spacing: 0.03em;

  background: var(--color-neutral-100);

  border-radius: 3px;
}

.pay-form__row {
  display: grid;

  grid-template-columns:
    repeat(
      2,
      minmax(0, 1fr)
    );

  gap: 0.75rem;
}

.pay-check {
  display: flex;

  align-items: flex-start;

  gap: 0.55rem;

  margin-top: 0.9rem;

  color: var(--color-navy-950);

  font-size: 0.88rem;

  cursor: pointer;
}

.pay-check input {
  width: 16px;
  height: 16px;

  margin-top: 0.15rem;

  accent-color: var(--color-green-700);
}

.pay-form__submit {
  width: 100%;

  margin-top: 1rem;
}

.pay-checkout :deep(.pay-form__submit) {
  width: 100%;

  min-height: 50px;
}

.pay-form__legal {
  margin-top: 0.7rem;

  color: var(--color-neutral-600);

  font-size: 0.75rem;

  line-height: 1.45;
}

.pay-form__legal a {
  color: var(--color-green-800);

  text-decoration: underline;
}

.pay-done {
  padding:
    1.5rem
    0.2rem
    0.5rem;
}

.pay-done__mark {
  display: grid;

  place-items: center;

  width: 48px;
  height: 48px;

  margin-bottom: 0.8rem;

  color: var(--color-white);

  background: var(--color-green-700);

  border-radius: var(--radius-pill);
}

.pay-done__kicker {
  color: var(--color-green-800);

  font-size: 0.72rem;
  font-weight: var(--weight-semibold);

  letter-spacing: 0.06em;

  text-transform: uppercase;
}

.pay-done__copy {
  max-width: 560px;

  margin:
    0.7rem
    0
    1.1rem;

  color: var(--color-neutral-700);

  font-size: 0.98rem;

  line-height: 1.55;
}

.pay-summary {
  display: grid;

  gap: 0.85rem;
}

.pay-summary__card,
.pay-custom {
  padding: 1.05rem;

  background: var(--color-white);

  border:
    1px solid
    rgb(7 27 44 / 7%);

  border-radius: var(--radius-lg);

  box-shadow:
    0 8px 24px
    rgb(7 27 44 / 4%);
}

.pay-summary__head,
.pay-custom h2 {
  display: flex;

  justify-content: space-between;
  align-items: center;

  gap: 0.75rem;
}

.pay-summary__head h2,
.pay-custom h2 {
  color: var(--color-navy-950);

  font-size: 1.02rem;
  font-weight: var(--weight-semibold);

  letter-spacing: -0.03em;
}

.pay-summary__head a {
  display: inline-flex;

  align-items: center;

  gap: 0.3rem;

  color: var(--color-green-800);

  font-size: 0.78rem;
  font-weight: var(--weight-semibold);
}

.pay-summary__service {
  display: grid;

  grid-template-columns:
    84px
    minmax(0, 1fr);

  gap: 0.75rem;

  margin-top: 0.9rem;
}

.pay-summary__service img {
  width: 84px;
  height: 72px;

  object-fit: cover;

  border-radius: 10px;
}

.pay-summary__service strong,
.pay-summary__service span {
  display: flex;

  align-items: center;

  gap: 0.3rem;
}

.pay-summary__service strong {
  color: var(--color-navy-950);

  font-size: 0.9rem;
}

.pay-summary__service span {
  margin-top: 0.12rem;

  color: var(--color-neutral-600);

  font-size: 0.75rem;
}

.pay-summary__lines {
  display: grid;

  gap: 0.45rem;

  margin-top: 0.95rem;

  padding-top: 0.85rem;

  border-top:
    1px solid
    var(--color-neutral-200);
}

.pay-summary__lines div {
  display: flex;

  justify-content: space-between;

  gap: 1rem;

  color: var(--color-neutral-700);

  font-size: 0.86rem;
}

.pay-summary__deposit dd {
  color: var(--color-green-700);
}

.pay-summary__due {
  margin-top: 0.25rem;

  padding-top: 0.65rem;

  border-top:
    1px solid
    var(--color-neutral-200);
}

.pay-summary__due dt,
.pay-summary__due dd {
  color: var(--color-navy-950);

  font-weight: var(--weight-semibold);
}

.pay-summary__custom-note,
.pay-summary__note {
  margin-top: 0.8rem;

  color: var(--color-neutral-600);

  font-size: 0.75rem;

  line-height: 1.4;
}

.pay-summary__note {
  display: flex;

  gap: 0.45rem;

  padding: 0.7rem;

  background: var(--color-green-50);

  border-radius: 10px;
}

.pay-summary__note svg {
  flex: 0 0 auto;

  margin-top: 0.1rem;

  color: var(--color-green-700);
}

.pay-custom h2 {
  justify-content: flex-start;

  gap: 0.4rem;
}

.pay-custom p {
  margin-top: 0.4rem;

  color: var(--color-neutral-600);

  font-size: 0.8rem;

  line-height: 1.45;
}

.pay-custom__link {
  margin-top: 0.55rem;

  padding: 0;

  color: var(--color-green-800);

  font: inherit;
  font-size: 0.84rem;
  font-weight: var(--weight-semibold);

  background: transparent;

  border: 0;

  cursor: pointer;
}

.pay-custom__form {
  display: flex;

  gap: 0.5rem;

  margin-top: 0.7rem;
}

.pay-custom__form input {
  width: 100%;

  min-height: 42px;

  padding: 0.55rem 0.7rem;

  font: inherit;

  border:
    1px solid
    var(--color-neutral-300);

  border-radius: 10px;
}

.sr-only {
  position: absolute;

  width: 1px;
  height: 1px;

  padding: 0;

  overflow: hidden;

  clip: rect(0, 0, 0, 0);

  white-space: nowrap;

  border: 0;
}

@media (max-width: 980px) {
  .pay-checkout__layout,
  .pay-methods,
  .pay-form__row {
    grid-template-columns: 1fr;
  }

  .pay-form__card-head {
    flex-direction: column;

    align-items: flex-start;
  }

  .card-marks {
    display: none;
  }

  .pay-field__control input {
    padding-right: 0.85rem;
  }
}
</style>
