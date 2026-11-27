<script setup lang="ts">
import { FilePen, Info, Lock } from '@lucide/vue'

const route = useRoute()
const amount = ref('')
const reference = ref('')
const pending = ref(false)
const formError = ref('')

const money = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
})

const amountPence = computed(() => {
  if (!/^\d{1,5}(\.\d{1,2})?$/.test(amount.value.trim()))
    return null

  const [pounds, pennies = ''] = amount.value.trim().split('.')
  const pence = Number(pounds) * 100 + Number(pennies.padEnd(2, '0'))

  return pence >= 100 && pence <= 1_000_000 ? pence : null
})

const formattedAmount = computed(() => amountPence.value === null
  ? '—'
  : money.format(amountPence.value / 100))

async function pay() {
  if (pending.value)
    return

  formError.value = ''

  if (amountPence.value === null) {
    formError.value = 'Enter an amount between £1 and £10,000, with up to two decimal places.'
    return
  }

  const invoiceReference = reference.value.trim()
  if (!/^[A-Za-z0-9][A-Za-z0-9 ._/-]{0,79}$/.test(invoiceReference)) {
    formError.value = 'Enter the invoice or quote reference provided by AJA Removals.'
    return
  }

  pending.value = true

  try {
    const result = await $fetch<{ url: string }>('/api/checkout', {
      method: 'POST',
      body: {
        amount: (amountPence.value / 100).toFixed(2),
        reference: invoiceReference,
      },
    })

    // Payment details are entered only on Stripe's hosted page.
    window.location.assign(result.url)
  }
  catch {
    formError.value = 'Unable to open secure checkout. Please try again shortly.'
    pending.value = false
  }
}
</script>

<template>
  <section id="pay-checkout" class="pay-checkout">
    <PageContainer class="pay-checkout__layout">
      <div class="pay-checkout__main">
        <ol class="pay-steps" aria-label="Payment progress">
          <li class="pay-steps__step pay-steps__step--current" aria-current="step">
            <span class="pay-steps__number">1</span>
            <span>
              <strong>Payment</strong>
              <span>Complete your payment</span>
            </span>
          </li>

          <li class="pay-steps__step">
            <span class="pay-steps__number">2</span>
            <span>
              <strong>Confirmation</strong>
              <span>Verify your payment</span>
            </span>
          </li>
        </ol>

        <form class="pay-form" @submit.prevent="pay">
          <h2 id="pay-step-title">Make a secure payment</h2>

          <div class="pay-methods">
            <div class="pay-method pay-method--selected">
              <Lock :size="20" :stroke-width="1.8" />
              <span class="pay-method__copy">
                <strong>Pay with Stripe</strong>
                <span>Pay by card or UK Bacs Direct Debit</span>
              </span>
              <span class="pay-method__brand pay-method__brand--stripe">stripe</span>
            </div>
          </div>

          <p v-if="route.query.cancelled === '1'" class="pay-form__notice" role="status">
            Checkout was interrupted. If you may have already paid, contact us before retrying.
          </p>

          <div class="pay-form__card-head">
            <h3>Your invoice details</h3>
            <p><Lock :size="14" /> Secure checkout</p>
          </div>

          <label class="pay-field">
            <span>Invoice or quote reference</span>
            <input
              v-model="reference"
              name="invoice-reference"
              maxlength="80"
              type="text"
              placeholder="e.g. AJA-1024"
              :disabled="pending"
              required
              @input="formError = ''"
            >
          </label>

          <label class="pay-field">
            <span>Agreed amount (£)</span>
            <input
              v-model="amount"
              name="amount"
              type="text"
              inputmode="decimal"
              maxlength="8"
              placeholder="125.00"
              :disabled="pending"
              required
              @input="formError = ''"
            >
          </label>

          <p class="pay-form__notice">
            Use the exact amount on your agreed invoice or quote. Enter your payment details securely on Stripe.
          </p>

          <p v-if="formError" class="pay-form__error" role="alert">
            {{ formError }}
          </p>

          <button class="pay-form__submit" type="submit" :disabled="pending">
            <Lock :size="16" :stroke-width="2" />
            {{ pending ? 'Opening Stripe…' : amountPence === null ? 'Continue to Stripe' : 'Pay ' + formattedAmount }}
          </button>

          <p class="pay-form__legal">
            By completing this payment, you agree to our
            <NuxtLink to="/policies#terms">Terms of Service</NuxtLink>,
            <NuxtLink to="/policies#refunds">Refund Policy</NuxtLink>
            and <NuxtLink to="/policies#privacy">Privacy Policy</NuxtLink>.
          </p>
        </form>
      </div>

      <aside class="pay-summary">
        <div class="pay-summary__card">
          <div class="pay-summary__head">
            <h2>Payment summary</h2>
          </div>

          <div class="pay-summary__service">
            <img
              src="/images/pay/pay-summary-end-of-tenancy-bedroom.png"
              alt="Clean bedroom prepared by AJA Removals"
            >
            <div>
              <strong>AJA Removals</strong>
              <span>Cleaning and removals services</span>
            </div>
          </div>

          <dl class="pay-summary__lines">
            <div>
              <dt>Invoice reference</dt>
              <dd>{{ reference.trim() || '—' }}</dd>
            </div>
            <div class="pay-summary__due">
              <dt>Amount to pay</dt>
              <dd>{{ formattedAmount }}</dd>
            </div>
          </dl>

          <p class="pay-summary__note">
            <Info :size="16" :stroke-width="1.8" />
            <span>Payment is verified with Stripe. Our team matches it against your invoice or quote.</span>
          </p>
        </div>

        <div class="pay-custom">
          <h2><FilePen :size="16" /> Need an invoice or quote?</h2>
          <p>Contact the team before making a payment if you are unsure of your reference or the amount due.</p>
          <NuxtLink class="pay-custom__link" to="/contact">Contact AJA Removals →</NuxtLink>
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

.pay-form h2 {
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
  display: grid; grid-template-columns: 1fr; gap: 0.75rem; margin-top: 0.9rem;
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


}

.pay-method--selected {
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

.pay-field > span {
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

.pay-form__notice {
  margin-top: 0.8rem;
  color: var(--color-neutral-600);
  font-size: 0.85rem;
  line-height: 1.5;
}
.pay-form__submit {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  min-height: 50px;
  margin-top: 1rem;
  padding: 0.8rem;
  border: 0;
  border-radius: 10px;
  background: var(--color-green-700);
  color: var(--color-white);
  font: inherit;
  font-weight: var(--weight-semibold);
  cursor: pointer;
}
.pay-form__submit:disabled {
  opacity: 0.65;
  cursor: wait;
}
.pay-summary__lines dd {
  text-align: right;
  overflow-wrap: anywhere;
}
.pay-custom__link {
  display: inline-block;
  text-decoration: underline;
}
@media (max-width: 980px) {
  .pay-checkout__layout { grid-template-columns: 1fr; }
  .pay-form__card-head { flex-direction: column; align-items: flex-start; }
}
</style>
