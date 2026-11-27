<script setup lang="ts">
const route = useRoute()

useHead({
  title: 'Services | AJA Removals',
  meta: [
    {
      name: 'description',
      content:
        'Professional cleaning for homes, landlords and businesses across the UK. Regular domestic, deep, end of tenancy, move-in, commercial and carpet cleaning.',
    },
  ],
})
</script>

<template>
  <NuxtPage v-if="route.params.slug" />

  <div v-else>
    <ServicesHero />

    <ServicesCatalog />

    <ServicesWhyChoose />

    <ServicesAddOns />

    <ServicesQuoteBanner />

    <ServicesFaq />
  </div>
</template>
