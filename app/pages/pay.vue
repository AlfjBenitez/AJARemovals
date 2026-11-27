<script setup lang="ts">
useHead({
  title: 'Pay | AJA Removals',
  meta: [
    {
      name: 'description',
      content:
        'Pay for your AJA Removals booking securely with Stripe Checkout. Enter the amount on your agreed invoice.',
    },
  ],
})
</script>

<template>
  <div>
    <PayHero />

    <PayCheckout />

    <PayAssurance />

    <PayFaq />

    <PayHelp />

    <PayFooter />
  </div>
</template>
