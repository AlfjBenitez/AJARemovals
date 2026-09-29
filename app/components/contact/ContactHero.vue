<script setup lang="ts">
import {
  Clock,
  Mail,
  MessageCircle,
  Phone,
} from '@lucide/vue'

import { contactDetails } from '~/data/contact'
</script>

<template>
  <section class="contact-hero">
    <div
      class="contact-hero__visual"
      aria-hidden="true"
    />

    <PageContainer class="contact-hero__container">
      <div class="contact-hero__copy">
        <AppBadge>
          Contact us
        </AppBadge>

        <h1 class="contact-hero__title">
          <span>Let’s talk about</span>

          <span class="contact-hero__title-accent">
            your clean.
          </span>
        </h1>

        <p class="contact-hero__description">
          Have a question, need a quote, or want to discuss a specific
          requirement? We’re here to help. Our friendly team will get
          back to you as quickly as possible.
        </p>

        <ul class="contact-hero__points">
          <li>
            <a :href="contactDetails.phoneHref">
              <span class="contact-hero__icon">
                <Phone
                  :size="16"
                  :stroke-width="1.8"
                />
              </span>

              <span>
                <strong>Call us</strong>
                <span>{{ contactDetails.phone }}</span>
              </span>
            </a>
          </li>

          <li>
            <a :href="`mailto:${contactDetails.email}`">
              <span class="contact-hero__icon">
                <Mail
                  :size="16"
                  :stroke-width="1.8"
                />
              </span>

              <span>
                <strong>Email us</strong>
                <span>{{ contactDetails.email }}</span>
              </span>
            </a>
          </li>

          <li>
            <a
              :href="contactDetails.whatsappHref"
              target="_blank"
              rel="noreferrer"
            >
              <span class="contact-hero__icon">
                <MessageCircle
                  :size="16"
                  :stroke-width="1.8"
                />
              </span>

              <span>
                <strong>WhatsApp</strong>
                <span>{{ contactDetails.whatsapp }}</span>
              </span>
            </a>
          </li>

          <li>
            <span class="contact-hero__icon">
              <Clock
                :size="16"
                :stroke-width="1.8"
              />
            </span>

            <span>
              <strong>Hours</strong>
              <span>{{ contactDetails.hours }}</span>
              <span>{{ contactDetails.sunday }}</span>
            </span>
          </li>
        </ul>
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.contact-hero {
  position: relative;

  overflow: hidden;

  background: var(--color-white);
}

.contact-hero__visual {
  position: absolute;

  inset:
    0
    0
    0
    auto;

  width: 46%;

  background-color: #e7eee9;

  background-image:
    url('/images/contact/contact-hero-hallway-plants-poster.png');

  background-position: 72% center;

  background-repeat: no-repeat;
  background-size: cover;
}

.contact-hero__container {
  position: relative;

  z-index: 2;

  display: flex;

  align-items: center;

  min-height:
    clamp(
      390px,
      34vw,
      480px
    );

  padding-block:
    clamp(
      2.25rem,
      3vw,
      3rem
    );
}

.contact-hero__copy {
  width: min(640px, 54%);
}

.contact-hero__title {
  display: flex;

  flex-direction: column;

  margin-top: 0.75rem;

  color: var(--color-navy-950);

  font-size:
    clamp(
      2.4rem,
      3.5vw,
      3.5rem
    );

  font-weight: var(--weight-semibold);

  line-height: 1.02;

  letter-spacing: -0.05em;
}

.contact-hero__title span {
  display: block;
}

.contact-hero__title-accent {
  color: var(--color-green-700);
}

.contact-hero__description {
  max-width: 480px;

  margin-top: 0.9rem;

  color: var(--color-neutral-700);

  font-size: 1rem;

  line-height: 1.55;
}

.contact-hero__points {
  display: flex;

  flex-wrap: wrap;

  gap: 1rem 1.35rem;

  margin-top: 1.4rem;
}

.contact-hero__points li,
.contact-hero__points a {
  display: flex;

  align-items: flex-start;

  gap: 0.55rem;

  max-width: 13rem;
}

.contact-hero__points strong,
.contact-hero__points li span span {
  display: block;
}

.contact-hero__points strong {
  color: var(--color-navy-950);

  font-size: 0.82rem;
  font-weight: var(--weight-semibold);
}

.contact-hero__points li span span {
  margin-top: 0.08rem;

  color: var(--color-neutral-600);

  font-size: 0.72rem;

  line-height: 1.35;
}

.contact-hero__icon {
  display: grid;

  place-items: center;

  width: 32px;
  height: 32px;

  flex: 0 0 auto;

  color: var(--color-green-700);

  background: var(--color-green-100);

  border-radius: var(--radius-pill);
}

@media (min-width: 1100px) {
  .contact-hero__title span {
    white-space: nowrap;
  }
}

@media (max-width: 980px) {
  .contact-hero {
    display: flex;

    flex-direction: column;
  }

  .contact-hero__container {
    order: 1;

    display: block;

    min-height: 0;
  }

  .contact-hero__copy {
    width: 100%;

    max-width: 640px;
  }

  .contact-hero__visual {
    position: relative;

    order: 2;

    width: 100%;
    height: 300px;
  }
}

@media (max-width: 560px) {
  .contact-hero__title {
    font-size:
      clamp(
        2.15rem,
        9vw,
        2.7rem
      );
  }

  .contact-hero__title span {
    white-space: normal;
  }

  .contact-hero__points li,
  .contact-hero__points a {
    max-width: none;

    flex: 1 1 140px;
  }
}
</style>
