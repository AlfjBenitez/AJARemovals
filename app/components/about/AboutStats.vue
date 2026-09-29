<script setup lang="ts">
import { aboutStats } from '~/data/about'
</script>

<template>
  <section
    class="about-stats"
    aria-label="AJA at a glance"
  >
    <PageContainer>
      <dl class="about-stats__list">
        <div
          v-for="stat in aboutStats"
          :key="stat.label"
          class="about-stats__item"
        >
          <dt
            class="about-stats__value"
            :class="{
              'about-stats__value--text': stat.textual,
            }"
          >
            {{ stat.value }}
          </dt>

          <dd class="about-stats__label">
            {{ stat.label }}
          </dd>
        </div>
      </dl>
    </PageContainer>
  </section>
</template>

<style scoped>
.about-stats {
  background: var(--color-green-50);
}

.about-stats__list {
  display: grid;

  grid-template-columns:
    repeat(
      4,
      minmax(0, 1fr)
    );
}

.about-stats__item {
  padding:
    clamp(
      1.35rem,
      2vw,
      1.85rem
    )
    1rem;

  text-align: center;

  border-left:
    1px solid
    var(--color-green-200);
}

.about-stats__item:first-child {
  border-left: 0;
}

.about-stats__value {
  color: var(--color-navy-950);

  font-size:
    clamp(
      1.7rem,
      2.2vw,
      2.15rem
    );

  font-weight: var(--weight-semibold);

  line-height: 1;

  letter-spacing: -0.04em;
}

.about-stats__value--text {
  font-size:
    clamp(
      1.2rem,
      1.6vw,
      1.55rem
    );

  line-height: 1.15;

  letter-spacing: -0.035em;
}

.about-stats__label {
  margin-top: 0.4rem;

  color: var(--color-neutral-600);

  font-size: 0.8rem;

  line-height: 1.35;
}

@media (max-width: 800px) {
  .about-stats__list {
    grid-template-columns:
      repeat(
        2,
        minmax(0, 1fr)
      );
  }

  .about-stats__item {
    border-top:
      1px solid
      var(--color-green-200);

    border-left: 0;
  }

  .about-stats__item:nth-child(-n + 2) {
    border-top: 0;
  }

  .about-stats__item:nth-child(even) {
    border-left:
      1px solid
      var(--color-green-200);
  }
}

@media (max-width: 460px) {
  .about-stats__list {
    grid-template-columns: 1fr;
  }

  .about-stats__item,
  .about-stats__item:nth-child(even),
  .about-stats__item:nth-child(-n + 2) {
    border-top:
      1px solid
      var(--color-green-200);

    border-left: 0;
  }

  .about-stats__item:first-child {
    border-top: 0;
  }
}
</style>
