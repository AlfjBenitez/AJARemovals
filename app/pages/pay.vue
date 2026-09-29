<script setup lang="ts">
useHead({
  title: 'Pay | AJA Removals',
  meta: [
    {
      name: 'description',
      content:
        'Pay for your AJA Removals booking securely with Stripe or Square. Card details are encrypted and never stored.',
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
