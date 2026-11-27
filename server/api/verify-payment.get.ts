import Stripe from 'stripe'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  setResponseHeader(event, 'Referrer-Policy', 'no-referrer')

  const sessionId = getQuery(event).session_id
  if (typeof sessionId !== 'string' || !/^cs_(test|live)_[A-Za-z0-9]{10,250}$/.test(sessionId)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid checkout session.' })
  }

  const secretKey = process.env.STRIPE_SECRET_KEY
  if (!secretKey) {
    throw createError({
      statusCode: 503,
      statusMessage: 'Payment verification is temporarily unavailable.',
    })
  }

  const stripe = new Stripe(secretKey)

  const session = await stripe.checkout.sessions.retrieve(sessionId).catch((error: unknown) => {
    if (error instanceof Stripe.errors.StripeInvalidRequestError && error.code === 'resource_missing') {
      throw createError({ statusCode: 404, statusMessage: 'Checkout session not found.' })
    }
    console.error('[stripe verify]', error instanceof Error ? error.name : 'UnknownError')
    throw createError({ statusCode: 502, statusMessage: 'Unable to verify payment right now.' })
  })

  if (session.mode !== 'payment'
    || session.currency !== 'gbp'
    || session.metadata?.purpose !== 'aja-invoice-payment') {
    throw createError({ statusCode: 404, statusMessage: 'Checkout session not found.' })
  }

  if (session.status === 'complete'
    && session.payment_status === 'paid'
    && typeof session.amount_total === 'number'
    && session.amount_total > 0) {
    return {
      status: 'paid' as const,
      amountPence: session.amount_total,
      reference: session.client_reference_id,
      testMode: !session.livemode,
    }
  }

  return {
    status: session.status === 'expired' ? 'expired' as const : 'unpaid' as const,
    amountPence: null,
    reference: null,
    testMode: !session.livemode,
  }
})
