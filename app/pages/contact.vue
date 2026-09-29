<script setup lang="ts">
useHead({
  title: 'Contact | AJA Removals',
  meta: [
    {
      name: 'description',
      content:
        'Contact AJA Removals about a clean, a quote or an existing booking. Call, email, WhatsApp or send a message.',
    },
  ],
})
</script>

<template>
  <div>
    <ContactHero />

    <ContactPanel />

    <ContactReasons />

    <ContactFaq />

    <ContactCta />
  </div>
</template>
