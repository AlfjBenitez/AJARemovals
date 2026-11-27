<script setup lang="ts">
import { Check, Info, Lock } from '@lucide/vue'

interface Verification {
  status: 'paid' | 'unpaid' | 'expired'
  amountPence: number | null
  reference: string | null
  testMode: boolean
}

useHead({
  title: 'Payment confirmation | AJA Removals',
  meta: [
    { name: 'robots', content: 'noindex, nofollow' },
    { name: 'referrer', content: 'no-referrer' },
  ],
})

const route = useRoute()
const pending = ref(true)
const result = ref<Verification | null>(null)
const error = ref('')
const money = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
})
const formattedAmount = computed(() => result.value?.amountPence == null
  ? '—'
  : money.format(result.value.amountPence / 100))

async function verify() {
  pending.value = true
  result.value = null
  error.value = ''

  const sessionId = route.query.session_id
  if (typeof sessionId !== 'string' || !sessionId) {
    error.value = 'No payment session was provided. If you have already paid, contact our team.'
    pending.value = false
    return
  }

  try {
    result.value = await $fetch<Verification>('/api/verify-payment', {
      query: { session_id: sessionId },
      cache: 'no-store',
    })
  }
  catch {
    error.value = 'We could not verify your payment right now. Please retry verification or contact the team before paying again.'
  }
  finally {
    pending.value = false
  }
}

onMounted(verify)
</script>

<template>
  <section class="confirmation">
    <PageContainer>
      <article class="confirmation__card" aria-live="polite">
        <template v-if="pending">
          <span class="confirmation__icon"><Lock :size="26" /></span>
          <h1>Verifying your payment</h1>
          <p>Checking payment status securely with Stripe…</p>
        </template>

        <template v-else-if="result?.status === 'paid'">
          <span class="confirmation__icon"><Check :size="28" /></span>
          <p class="confirmation__kicker">Payment confirmed</p>
          <h1>Payment successful</h1>
          <p v-if="result.testMode" class="confirmation__test">
            Test payment — no real money was charged.
          </p>
          <p>Thank you. Stripe has confirmed your payment to AJA Removals.</p>

          <dl class="confirmation__details">
            <div>
              <dt>Amount paid</dt>
              <dd>{{ formattedAmount }}</dd>
            </div>
            <div>
              <dt>Invoice reference</dt>
              <dd>{{ result.reference || '—' }}</dd>
            </div>
            <div>
              <dt>Payment provider</dt>
              <dd>Stripe</dd>
            </div>
          </dl>
          <p>Our team will match this payment against your agreed invoice or quote.</p>
          <AppButton to="/">Back to home</AppButton>
        </template>

        <template v-else>
          <span class="confirmation__icon confirmation__icon--neutral"><Info :size="26" /></span>
          <h1>Payment not confirmed</h1>
          <p v-if="error">{{ error }}</p>
          <p v-else-if="result?.status === 'expired'">
            This checkout session has expired without a confirmed payment.
          </p>
          <p v-else>
            Stripe has not confirmed payment for this session yet. Bacs Direct Debit can take several business days to clear. Do not pay again until you have checked the status.
          </p>
          <div class="confirmation__actions">
            <button type="button" class="confirmation__retry" @click="verify">Check payment again</button>
            <NuxtLink to="/contact">Contact us</NuxtLink>
          </div>
        </template>
      </article>
    </PageContainer>
  </section>
</template>

<style scoped>
.confirmation {
  min-height: 65vh;
  display: grid;
  align-items: center;
  padding-block: clamp(2rem, 6vw, 5rem);
  background: var(--color-neutral-50);
}
.confirmation__card {
  max-width: 580px;
  margin-inline: auto;
  padding: clamp(1.5rem, 4vw, 3rem);
  background: var(--color-white);
  border: 1px solid var(--color-neutral-200);
  border-radius: var(--radius-lg);
  box-shadow: 0 8px 24px rgb(7 27 44 / 4%);
}
.confirmation__icon {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  margin-bottom: 1rem;
  color: var(--color-white);
  background: var(--color-green-700);
  border-radius: var(--radius-pill);
}
.confirmation__icon--neutral {
  color: var(--color-neutral-700);
  background: var(--color-neutral-100);
}
.confirmation__kicker {
  color: var(--color-green-800);
  font-weight: var(--weight-semibold);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.confirmation h1 {
  color: var(--color-navy-950);
  font-weight: var(--weight-semibold);
  font-size: clamp(1.8rem, 4vw, 2.5rem);
  line-height: 1.15;
}
.confirmation p:not(.confirmation__kicker) {
  margin-block: 0.85rem;
  color: var(--color-neutral-700);
  line-height: 1.6;
}
.confirmation__test {
  padding: 0.65rem;
  background: var(--color-neutral-100);
  border-radius: 8px;
}
.confirmation__details {
  display: grid;
  gap: 0.6rem;
  padding: 1rem;
  margin-block: 1rem;
  background: var(--color-neutral-50);
  border-radius: 10px;
}
.confirmation__details div {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}
.confirmation__details dd {
  font-weight: var(--weight-semibold);
  text-align: right;
  overflow-wrap: anywhere;
}
.confirmation__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  margin-top: 1rem;
}
.confirmation__retry {
  padding: 0.75rem 1rem;
  border: 0;
  border-radius: 10px;
  background: var(--color-green-700);
  color: var(--color-white);
  font: inherit;
  cursor: pointer;
}
.confirmation__actions a {
  color: var(--color-green-800);
  text-decoration: underline;
}
</style>
