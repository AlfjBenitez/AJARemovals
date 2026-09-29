<template>
  <section class="contact-panel">
    <PageContainer class="contact-panel__layout">
      <ContactForm />

      <ContactReach />
    </PageContainer>
  </section>
</template>

<style scoped>
.contact-panel {
  background: var(--color-neutral-50);
}

.contact-panel__layout {
  display: grid;

  grid-template-columns:
    minmax(0, 1.15fr)
    minmax(320px, 0.95fr);

  gap:
    clamp(
      1.25rem,
      2vw,
      2rem
    );

  padding-block:
    clamp(
      1.75rem,
      3vw,
      2.5rem
    );
}

@media (max-width: 980px) {
  .contact-panel__layout {
    grid-template-columns: 1fr;
  }
}
</style>
