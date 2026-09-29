<script setup lang="ts">
useHead({
  title: 'Policies | AJA Removals',
  meta: [
    {
      name: 'description',
      content:
        'Read AJA Removals terms of service, booking and cancellation, refunds, payments, privacy, cookies and complaints policies.',
    },
  ],
})
</script>

<template>
  <div>
    <PoliciesHero />

    <PoliciesBrowser />

    <PoliciesExplore />

    <PoliciesFooter />
  </div>
</template>
