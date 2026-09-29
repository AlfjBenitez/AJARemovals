<script setup lang="ts">
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from '@lucide/vue'

import { payFooter } from '~/data/pay'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Areas', to: '/about#areas' },
  { label: 'Book a Clean', to: '/book' },
  { label: 'Contact', to: '/contact' },
]

const policies = [
  { label: 'Terms of Service', to: '/policies#terms' },
  { label: 'Refund Policy', to: '/policies#refunds' },
  { label: 'Privacy Policy', to: '/policies#privacy' },
  { label: 'Cookie Policy', to: '/policies#cookies' },
]
</script>

<template>
  <footer class="pay-footer">
    <PageContainer class="pay-footer__grid">
      <NuxtLink
        to="/"
        class="brand"
        aria-label="AJA Removals home"
      >
        <span class="brand__main">
          <span class="brand__aja">AJA</span>
          <span class="brand__removals">Removals</span>
        </span>

        <span class="brand__tagline">
          Cleaning &amp; Property Services
        </span>
      </NuxtLink>

      <div>
        <h2>Quick Links</h2>

        <ul>
          <li
            v-for="link in quickLinks"
            :key="link.label"
          >
            <NuxtLink :to="link.to">
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </div>

      <div>
        <h2>Policies</h2>

        <ul>
          <li
            v-for="policy in policies"
            :key="policy.to"
          >
            <NuxtLink :to="policy.to">
              {{ policy.label }}
            </NuxtLink>
          </li>
        </ul>
      </div>

      <div>
        <h2>Contact</h2>

        <ul class="pay-footer__contact">
          <li>
            <Mail
              :size="15"
              :stroke-width="1.8"
            />

            <a :href="`mailto:${payFooter.email}`">
              {{ payFooter.email }}
            </a>
          </li>

          <li>
            <Phone
              :size="15"
              :stroke-width="1.8"
            />

            <a :href="payFooter.phoneHref">
              {{ payFooter.phone }}
            </a>
          </li>

          <li>
            <MapPin
              :size="15"
              :stroke-width="1.8"
            />

            <span>{{ payFooter.address }}</span>
          </li>

          <li>
            <Clock
              :size="15"
              :stroke-width="1.8"
            />

            <span>{{ payFooter.hours }}</span>
          </li>
        </ul>
      </div>

      <div class="pay-footer__social">
        <div class="pay-footer__icons">
          <a
            href="https://facebook.com"
            aria-label="Facebook"
            target="_blank"
            rel="noreferrer"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fill="currentColor"
                d="M14.5 8.5V6.8c0-.7.5-1 1.2-1H17V3h-2.1C12.4 3 11 4.5 11 6.6v1.9H9v2.7h2V21h3.5v-9.8h2.3l.4-2.7h-2.7Z"
              />
            </svg>
          </a>

          <a
            href="https://instagram.com"
            aria-label="Instagram"
            target="_blank"
            rel="noreferrer"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                d="M8 4.5h8A3.5 3.5 0 0 1 19.5 8v8a3.5 3.5 0 0 1-3.5 3.5H8A3.5 3.5 0 0 1 4.5 16V8A3.5 3.5 0 0 1 8 4.5Z"
              />
              <circle
                cx="12"
                cy="12"
                r="3.2"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
              />
              <circle
                cx="16.6"
                cy="7.4"
                r="0.8"
                fill="currentColor"
              />
            </svg>
          </a>

          <a
            href="https://wa.me/442012345678"
            aria-label="WhatsApp"
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle
              :size="16"
              :stroke-width="1.8"
            />
          </a>
        </div>

        <div class="pay-footer__providers">
          <span>stripe</span>
          <span>Square</span>
        </div>

        <p>Secure payments. A cleaner, healthier space.</p>
      </div>
    </PageContainer>

    <PageContainer>
      <p class="pay-footer__legal">
        © 2026 AJA Removals. All rights reserved.
      </p>
    </PageContainer>
  </footer>
</template>

<style scoped>
.pay-footer {
  padding-top: 2.4rem;

  background: var(--color-white);

  border-top:
    1px solid
    rgb(7 27 44 / 8%);
}

.pay-footer__grid {
  display: grid;

  grid-template-columns:
    1.2fr
    0.8fr
    0.9fr
    1.2fr
    1fr;

  gap: 1.5rem;

  padding-bottom: 1.8rem;
}

.brand {
  display: inline-flex;

  flex-direction: column;
  align-items: flex-start;
}

.brand__main {
  display: flex;

  align-items: baseline;
}

.brand__aja {
  color: var(--color-navy-950);

  font-size: 1.7rem;
  font-weight: var(--weight-bold);

  line-height: 0.9;
}

.brand__removals {
  margin-left: 0.18rem;

  color: var(--color-green-700);

  font-size: 1.15rem;
}

.brand__tagline {
  margin-top: 0.25rem;

  color: var(--color-neutral-600);

  font-size: 0.58rem;

  letter-spacing: 0.04em;

  text-transform: uppercase;
}

.pay-footer h2 {
  color: var(--color-navy-950);

  font-size: 0.92rem;
  font-weight: var(--weight-semibold);
}

.pay-footer li + li {
  margin-top: 0.4rem;
}

.pay-footer a,
.pay-footer__contact span {
  color: var(--color-neutral-700);

  font-size: 0.84rem;
}

.pay-footer a:hover {
  color: var(--color-green-800);
}

.pay-footer__contact li {
  display: flex;

  align-items: flex-start;

  gap: 0.45rem;
}

.pay-footer__contact svg {
  flex: 0 0 auto;

  margin-top: 0.12rem;

  color: var(--color-green-700);
}

.pay-footer__icons {
  display: flex;

  gap: 0.45rem;
}

.pay-footer__icons a {
  display: grid;

  place-items: center;

  width: 32px;
  height: 32px;

  color: var(--color-navy-950);

  border:
    1px solid
    var(--color-neutral-300);

  border-radius: var(--radius-pill);
}

.pay-footer__icons svg {
  width: 15px;
  height: 15px;
}

.pay-footer__providers {
  display: flex;

  gap: 0.45rem;

  margin-top: 0.85rem;
}

.pay-footer__providers span {
  padding: 0.25rem 0.45rem;

  color: var(--color-navy-950);

  font-size: 0.75rem;
  font-weight: var(--weight-bold);

  border:
    1px solid
    var(--color-neutral-300);

  border-radius: 6px;
}

.pay-footer__providers span:first-child {
  color: #635bff;

  font-weight: var(--weight-bold);

  letter-spacing: -0.04em;
}

.pay-footer__social p,
.pay-footer__legal {
  margin-top: 0.7rem;

  color: var(--color-neutral-600);

  font-size: 0.75rem;
}

.pay-footer__legal {
  padding-top: 0.9rem;
  padding-bottom: 1.2rem;

  border-top:
    1px solid
    rgb(7 27 44 / 8%);
}

@media (max-width: 980px) {
  .pay-footer__grid {
    grid-template-columns:
      repeat(
        2,
        minmax(0, 1fr)
      );
  }
}

@media (max-width: 560px) {
  .pay-footer__grid {
    grid-template-columns: 1fr;
  }
}
</style>
