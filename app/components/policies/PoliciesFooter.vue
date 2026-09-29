<script setup lang="ts">
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from '@lucide/vue'

import { policies } from '~/data/policies'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Book a Clean', to: '/book' },
  { label: 'Pay', to: '/pay' },
  { label: 'Contact', to: '/contact' },
]
</script>

<template>
  <footer class="policies-footer">
    <PageContainer class="policies-footer__grid">
      <div>
        <NuxtLink
          to="/"
          class="brand"
          aria-label="AJA Removals home"
        >
          <span class="brand__aja">AJA</span>
          <span class="brand__removals">Removals</span>
        </NuxtLink>

        <p>
          Professional cleaning and property services for homes, rentals
          and businesses across the UK.
        </p>

        <div class="policies-footer__social">
          <a
            href="https://facebook.com"
            aria-label="Facebook"
            target="_blank"
            rel="noreferrer"
          >
            f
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
              <rect
                x="5"
                y="5"
                width="14"
                height="14"
                rx="4"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
              />
              <circle
                cx="12"
                cy="12"
                r="3"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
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
              :size="15"
              :stroke-width="1.8"
            />
          </a>
        </div>
      </div>

      <div>
        <h2>Quick Links</h2>

        <ul>
          <li
            v-for="link in quickLinks"
            :key="link.to"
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
            :key="policy.slug"
          >
            <NuxtLink :to="`/policies#${policy.slug}`">
              {{ policy.label }}
            </NuxtLink>
          </li>
        </ul>
      </div>

      <div>
        <h2>Contact</h2>

        <ul class="policies-footer__contact">
          <li>
            <Mail
              :size="15"
              :stroke-width="1.8"
            />
            <a href="mailto:info@ajaremovals.co.uk">info@ajaremovals.co.uk</a>
          </li>
          <li>
            <Phone
              :size="15"
              :stroke-width="1.8"
            />
            <a href="tel:+442012345678">+44 20 1234 5678</a>
          </li>
          <li>
            <MapPin
              :size="15"
              :stroke-width="1.8"
            />
            <span>London, United Kingdom</span>
          </li>
          <li>
            <Clock
              :size="15"
              :stroke-width="1.8"
            />
            <span>Mon – Sat: 8:00 AM – 6:00 PM<br>Sunday: Closed</span>
          </li>
        </ul>
      </div>

      <div class="policies-footer__pay">
        <div>
          <span>stripe</span>
          <span>Square</span>
        </div>

        <p>Secure payments. A cleaner, healthier space.</p>

        <p class="policies-footer__copy">
          © 2026 AJA Removals Ltd.<br>
          All rights reserved.
        </p>
      </div>
    </PageContainer>
  </footer>
</template>

<style scoped>
.policies-footer {
  padding-block: 2.2rem 1.6rem;

  color: rgb(255 255 255 / 82%);

  background: var(--color-green-950);
}

.policies-footer__grid {
  display: grid;

  grid-template-columns:
    1.3fr
    0.7fr
    0.9fr
    1.1fr
    0.9fr;

  gap: 1.4rem;
}

.brand {
  display: inline-flex;

  align-items: baseline;
}

.brand__aja {
  color: var(--color-white);

  font-size: 1.55rem;
  font-weight: var(--weight-bold);

  line-height: 0.9;
}

.brand__removals {
  margin-left: 0.18rem;

  color: #b7ddd4;

  font-size: 1.05rem;
}

.policies-footer__grid > div > p {
  max-width: 240px;

  margin-top: 0.7rem;

  font-size: 0.82rem;

  line-height: 1.5;
}

.policies-footer h2 {
  color: var(--color-white);

  font-size: 0.92rem;
  font-weight: var(--weight-semibold);
}

.policies-footer li + li {
  margin-top: 0.38rem;
}

.policies-footer a,
.policies-footer span {
  color: rgb(255 255 255 / 82%);

  font-size: 0.84rem;
}

.policies-footer a:hover {
  color: var(--color-white);
}

.policies-footer__social {
  display: flex;

  gap: 0.4rem;

  margin-top: 0.9rem;
}

.policies-footer__social a {
  display: grid;

  place-items: center;

  width: 30px;
  height: 30px;

  color: var(--color-white);

  font-size: 0.85rem;

  border:
    1px solid
    rgb(255 255 255 / 35%);

  border-radius: var(--radius-pill);
}

.policies-footer__social svg {
  width: 14px;
  height: 14px;
}

.policies-footer__contact li {
  display: flex;

  align-items: flex-start;

  gap: 0.4rem;
}

.policies-footer__contact svg {
  flex: 0 0 auto;

  margin-top: 0.15rem;

  color: #b7ddd4;
}

.policies-footer__pay {
  text-align: right;
}

.policies-footer__pay div {
  display: flex;

  justify-content: flex-end;

  gap: 0.4rem;
}

.policies-footer__pay div span {
  padding: 0.25rem 0.45rem;

  color: var(--color-white);

  font-size: 0.75rem;
  font-weight: var(--weight-bold);

  border:
    1px solid
    rgb(255 255 255 / 35%);

  border-radius: 6px;
}

.policies-footer__pay div span:first-child {
  color: #c7c2ff;

  letter-spacing: -0.04em;
}

.policies-footer__pay p {
  margin-left: auto;
}

.policies-footer__copy {
  margin-top: 1.4rem;

  font-size: 0.75rem;
}

@media (max-width: 980px) {
  .policies-footer__grid {
    grid-template-columns:
      repeat(
        2,
        minmax(0, 1fr)
      );
  }

  .policies-footer__pay {
    text-align: left;
  }

  .policies-footer__pay div,
  .policies-footer__pay p {
    justify-content: flex-start;

    margin-left: 0;
  }
}

@media (max-width: 560px) {
  .policies-footer__grid {
    grid-template-columns: 1fr;
  }
}
</style>
