<script setup lang="ts">
import {
  aboutImages,
  aboutTeamPoints,
} from '~/data/about'
</script>

<template>
  <section
    class="about-team"
    aria-labelledby="about-team-title"
  >
    <PageContainer class="about-team__layout">
      <div class="about-team__photo">
        <img
          :src="aboutImages.team"
          :alt="aboutImages.teamAlt"
          class="about-team__image"
        >
      </div>

      <div class="about-team__copy">
        <AppBadge>
          Our Team
        </AppBadge>

        <h2
          id="about-team-title"
          class="about-team__title"
        >
          Trusted, experienced and professional.
        </h2>

        <p class="about-team__description">
          Our cleaning team is carefully selected, trained
          and supported to ensure a consistently high level
          of service. We take pride in professionalism,
          reliability and attention to detail.
        </p>

        <ul class="about-team__points">
          <li
            v-for="point in aboutTeamPoints"
            :key="point.title"
            class="team-card"
          >
            <span class="team-card__icon">
              <AboutGlyph
                :name="point.icon"
                :size="18"
              />
            </span>

            <span class="team-card__label">
              {{ point.title }}
            </span>
          </li>
        </ul>
      </div>
    </PageContainer>
  </section>
</template>

<style scoped>
.about-team {
  background: var(--color-green-50);
}

.about-team__layout {
  display: grid;

  grid-template-columns:
    minmax(260px, 0.82fr)
    minmax(0, 1.18fr);

  align-items: center;

  gap:
    clamp(
      2rem,
      4vw,
      4.5rem
    );

  padding-block:
    clamp(
      2.5rem,
      4vw,
      3.75rem
    );
}

.about-team__photo {
  overflow: hidden;

  border-radius: var(--radius-lg);

  aspect-ratio: 4 / 4.4;

  background: #e4ece8;
}

.about-team__image {
  width: 100%;
  height: 100%;

  object-fit: cover;
  object-position: center 6%;

  transform: scale(1.34);
  transform-origin: center 6%;
}

.about-team__copy {
  display: flex;

  flex-direction: column;
  align-items: flex-start;

  min-width: 0;
}

.about-team__title {
  max-width: 16ch;

  margin-top: 0.65rem;

  color: var(--color-navy-950);

  font-size:
    clamp(
      1.9rem,
      2.8vw,
      2.5rem
    );

  font-weight: var(--weight-semibold);

  line-height: 1.08;

  letter-spacing: -0.045em;
}

.about-team__description {
  max-width: 540px;

  margin-top: 0.8rem;

  color: var(--color-neutral-700);

  font-size:
    clamp(
      0.9rem,
      1.05vw,
      0.98rem
    );

  line-height: 1.6;
}

.about-team__points {
  display: grid;

  grid-template-columns:
    repeat(
      4,
      minmax(0, 1fr)
    );

  gap: 0.65rem;

  width: 100%;

  margin-top: 1.35rem;
}

.team-card {
  display: flex;

  flex-direction: column;
  align-items: flex-start;

  gap: 0.65rem;

  min-width: 0;

  padding:
    0.8rem
    0.7rem
    0.85rem;

  background: var(--color-white);

  border:
    1px solid
    rgb(7 27 44 / 8%);

  border-radius: 14px;
}

.team-card__icon {
  display: grid;

  place-items: center;

  width: 32px;
  height: 32px;

  color: var(--color-green-800);

  background: var(--color-green-100);

  border-radius: 8px;
}

.team-card__label {
  color: var(--color-navy-950);

  font-size: 0.78rem;
  font-weight: var(--weight-semibold);

  line-height: 1.3;
}

@media (max-width: 800px) {
  .about-team__layout {
    grid-template-columns: 1fr;
  }

  .about-team__photo {
    max-height: 420px;

    aspect-ratio: 16 / 11;
  }
}

@media (max-width: 640px) {
  .about-team__points {
    grid-template-columns:
      repeat(
        2,
        minmax(0, 1fr)
      );
  }
}
</style>
