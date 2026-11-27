import Stripe from 'stripe'

// Replace this with the actual public origin before deploying.
// This is not a secret or a second environment variable.
const PRODUCTION_ORIGIN = 'https://ajaremovals.co'
const PURPOSE = 'aja-invoice-payment'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'no-store')

  const secretKey = process.env.STRIPE_SECRET_KEY
  if (!secretKey) {
    throw createError({
      statusCode: 503,
      statusMessage: 'Payments are temporarily unavailable.',
    })
  }

  // A public payment form intentionally permits customer-entered invoice amounts.
  // Never use these values as proof an invoice was settled in full.
  const body = await readBody<{
    amount?: unknown
    reference?: unknown
  } | null>(event)

  const amount = body?.amount
  const reference = typeof body?.reference === 'string' ? body.reference.trim() : ''

  if (typeof amount !== 'string' || !/^\d{1,5}(\.\d{1,2})?$/.test(amount)) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a valid amount in GBP.' })
  }

  const [pounds, pennies = ''] = amount.split('.')
  const amountPence = Number(pounds) * 100 + Number(pennies.padEnd(2, '0'))

  // Business guardrails: £1–£10,000 per payment.
  if (!Number.isSafeInteger(amountPence) || amountPence < 100 || amountPence > 1_000_000) {
    throw createError({ statusCode: 400, statusMessage: 'Enter an amount between GBP 1 and GBP 10000.' })
  }

  if (!/^[A-Za-z0-9][A-Za-z0-9 ._/-]{0,79}$/.test(reference)) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a valid invoice or quote reference.' })
  }

  const origin = import.meta.dev ? getRequestURL(event).origin : PRODUCTION_ORIGIN
  const requestOrigin = getRequestHeader(event, 'origin')

  if (requestOrigin && requestOrigin !== origin) {
    throw createError({ statusCode: 403, statusMessage: 'Invalid payment origin.' })
  }

  const stripe = new Stripe(secretKey)

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      allowed_payment_method_types: ['card', 'bacs_debit'],
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: 'gbp',
            unit_amount: amountPence,
            product_data: {
              name: 'AJA Removals - invoice payment',
            },
          },
        },
      ],
      client_reference_id: reference,
      metadata: { purpose: PURPOSE, reference },
      payment_intent_data: {
        metadata: { purpose: PURPOSE, reference },
      },
      success_url: origin + '/payment-success?session_id={CHECKOUT_SESSION_ID}',
      cancel_url: origin + '/pay?cancelled=1',
    })

    if (!session.url) {
      throw new Error('Checkout URL unavailable')
    }

    return { url: session.url }
  }
  catch (error) {
    // Log an error category only, never payment details or credentials.
    console.error('[stripe checkout]', error instanceof Error ? error.name : 'UnknownError')
    throw createError({
      statusCode: 502,
      statusMessage: 'Unable to start checkout. Please try again.',
    })
  }
})
