<script setup lang="ts">
import { ShieldCheck } from '@lucide/vue'
</script>

<template>
  <section class="policies-hero">
    <div
      class="policies-hero__visual"
      aria-hidden="true"
    />

    <PageContainer class="policies-hero__container">
      <div class="policies-hero__copy">
        <AppBadge>
          Policies &amp; terms
        </AppBadge>

        <h1 class="policies-hero__title">
          <span>Clear policies for</span>

          <span class="policies-hero__title-accent">
            a better experience.
          </span>
        </h1>

        <p class="policies-hero__description">
          We want you to feel confident when booking with AJA Removals.
          Here you’ll find our terms of service, cancellation and refund policy,
          privacy policy, cookie policy and other important information.
        </p>
      </div>
    </PageContainer>

    <aside class="principles-card">
      <span>
        <ShieldCheck
          :size="18"
          :stroke-width="1.75"
        />
      </span>

      <h2>Fair. Transparent. Customer focused.</h2>

      <p>
        We believe in clear terms, honest communication and doing the right thing.
      </p>
    </aside>
  </section>
</template>

<style scoped>
.policies-hero {
  position: relative;

  overflow: hidden;

  background: var(--color-white);
}

.policies-hero__visual {
  position: absolute;

  inset:
    0
    0
    0
    auto;

  width: 44%;

  background-color: #e7eee9;

  background-image:
    url('/images/policies/policies-hero-counter-towels-spray.png');

  background-position: center 55%;

  background-repeat: no-repeat;
  background-size: cover;
}

.policies-hero__container {
  position: relative;

  z-index: 2;

  display: flex;

  align-items: center;

  min-height:
    clamp(
      340px,
      28vw,
      420px
    );

  padding-block:
    clamp(
      2.2rem,
      3vw,
      3rem
    );
}

.policies-hero__copy {
  width: min(620px, 54%);
}

.policies-hero__title {
  display: flex;

  flex-direction: column;

  margin-top: 0.75rem;

  color: var(--color-navy-950);

  font-size:
    clamp(
      2.35rem,
      3.4vw,
      3.4rem
    );

  font-weight: var(--weight-semibold);

  line-height: 1.02;

  letter-spacing: -0.05em;
}

.policies-hero__title span {
  display: block;
}

.policies-hero__title-accent {
  color: var(--color-green-700);
}

.policies-hero__description {
  max-width: 480px;

  margin-top: 0.9rem;

  color: var(--color-neutral-700);

  font-size: 1rem;

  line-height: 1.55;
}

.principles-card {
  position: absolute;

  z-index: 3;

  right:
    clamp(
      1.25rem,
      3vw,
      3rem
    );

  bottom:
    clamp(
      1.25rem,
      2.5vw,
      2.2rem
    );

  width: min(260px, 26vw);

  padding: 1rem;

  background: var(--color-white);

  border-radius: 16px;

  box-shadow:
    0 16px 40px
    rgb(7 27 44 / 12%);
}

.principles-card > span {
  display: grid;

  place-items: center;

  width: 34px;
  height: 34px;

  color: var(--color-green-700);

  background: var(--color-green-100);

  border-radius: 10px;
}

.principles-card h2 {
  margin-top: 0.65rem;

  color: var(--color-navy-950);

  font-size: 1rem;
  font-weight: var(--weight-semibold);

  line-height: 1.3;

  letter-spacing: -0.03em;
}

.principles-card p {
  margin-top: 0.35rem;

  color: var(--color-neutral-600);

  font-size: 0.8rem;

  line-height: 1.45;
}

@media (min-width: 1100px) {
  .policies-hero__title span {
    white-space: nowrap;
  }
}

@media (max-width: 980px) {
  .policies-hero {
    display: flex;

    flex-direction: column;
  }

  .policies-hero__container {
    order: 1;

    display: block;

    min-height: 0;
  }

  .policies-hero__copy {
    width: 100%;

    max-width: 640px;
  }

  .policies-hero__visual {
    position: relative;

    order: 2;

    width: 100%;
    height: 280px;
  }

  .principles-card {
    position: relative;

    order: 3;

    right: auto;
    bottom: auto;

    width: min(420px, calc(100% - 2rem));

    margin:
      -2.2rem
      auto
      1.25rem;
  }
}

@media (max-width: 560px) {
  .policies-hero__title {
    font-size:
      clamp(
        2.1rem,
        9vw,
        2.6rem
      );
  }

  .policies-hero__title span {
    white-space: normal;
  }
}
</style>
