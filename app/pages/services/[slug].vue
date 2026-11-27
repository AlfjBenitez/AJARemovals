<script setup lang="ts">
import {
  Armchair,
  ArrowLeft,
  Building2,
  Check,
  House,
  KeyRound,
  Sparkles,
  Truck,
} from '@lucide/vue'

import { services } from '~/data/services'

const route = useRoute()
const service = services.find(item => item.slug === route.params.slug)

if (!service) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Service not found',
  })
}

const iconMap = {
  home: House,
  sparkles: Sparkles,
  key: KeyRound,
  truck: Truck,
  building: Building2,
  sofa: Armchair,
}

useHead({
  title: `${service.title} | AJA Removals`,
  meta: [
    {
      name: 'description',
      content: service.description,
    },
  ],
})
</script>

<template>
  <main class="service-page">
    <PageContainer>
      <NuxtLink class="service-page__back" to="/services">
        <ArrowLeft :size="16" />
        All services
      </NuxtLink>

      <article class="service-page__content">
        <div class="service-page__copy">
          <span class="service-page__icon">
            <component :is="iconMap[service.icon]" :size="24" />
          </span>
          <AppBadge>Our services</AppBadge>
          <h1>{{ service.title }}</h1>
          <p class="service-page__description">{{ service.description }}</p>

          <h2>What's included</h2>
          <ul>
            <li v-for="item in service.includes" :key="item">
              <Check :size="17" />
              {{ item }}
            </li>
          </ul>

          <div class="service-page__actions">
            <AppButton to="/book">Get a quote</AppButton>
            <AppButton to="/contact" variant="outline">Contact us</AppButton>
          </div>
        </div>

        <img
          class="service-page__image"
          :src="service.detailImage"
          :alt="service.detailImageAlt"
        >
      </article>
    </PageContainer>
  </main>
</template>

<style scoped>
.service-page {
  padding-block: clamp(2rem, 6vw, 5rem);
  background: var(--color-neutral-50);
}

.service-page__back {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  color: var(--color-green-800);
  text-decoration: none;
}

.service-page__content {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(2rem, 5vw, 4rem);
  align-items: center;
  padding: clamp(1.5rem, 4vw, 3.5rem);
  background: var(--color-white);
  border: 1px solid var(--color-neutral-200);
  border-radius: var(--radius-lg);
}

.service-page__icon {
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  margin-bottom: 1rem;
  color: var(--color-green-800);
  background: var(--color-green-50);
  border-radius: var(--radius-md);
}

.service-page h1 {
  margin-top: 0.75rem;
  color: var(--color-navy-950);
  font-size: clamp(2rem, 4vw, 3rem);
  line-height: 1.1;
}

.service-page__description {
  margin-top: 1rem;
  color: var(--color-neutral-700);
  line-height: 1.7;
}

.service-page h2 {
  margin-top: 1.75rem;
  color: var(--color-navy-950);
  font-size: 1.2rem;
}

.service-page ul {
  display: grid;
  gap: 0.75rem;
  margin-top: 0.9rem;
  padding: 0;
  list-style: none;
}

.service-page li {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  color: var(--color-neutral-700);
}

.service-page li svg {
  flex: 0 0 auto;
  color: var(--color-green-700);
}

.service-page__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2rem;
}

.service-page__image {
  width: 100%;
  max-height: 34rem;
  object-fit: cover;
  border-radius: var(--radius-lg);
}

@media (max-width: 760px) {
  .service-page__content {
    grid-template-columns: 1fr;
  }

  .service-page__image {
    grid-row: 1;
  }
}
</style>
