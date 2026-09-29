<script setup lang="ts">
defineProps<{
  before: string
  after: string
  beforeAlt?: string
  afterAlt?: string
}>()
</script>

<template>
  <div class="comparison">
    <figure class="comparison__panel">
      <img
        :src="before"
        :alt="beforeAlt || 'Space before professional cleaning'"
        class="comparison__image"
      >

      <figcaption
        class="
          comparison__label
          comparison__label--before
        "
      >
        Before
      </figcaption>
    </figure>

    <figure class="comparison__panel">
      <img
        :src="after"
        :alt="afterAlt || 'Space after professional cleaning'"
        class="comparison__image"
      >

      <figcaption
        class="
          comparison__label
          comparison__label--after
        "
      >
        After
      </figcaption>
    </figure>
  </div>
</template>

<style scoped>
.comparison {
  display: grid;

  grid-template-columns:
    repeat(
      2,
      minmax(0, 1fr)
    );

  width: 100%;

  overflow: hidden;

  background:
    var(--color-neutral-100);

  border-radius: 8px;
}

.comparison__panel {
  position: relative;

  min-width: 0;

  aspect-ratio: 1.23 / 1;

  overflow: hidden;
}

.comparison__panel
+ .comparison__panel {
  border-left:
    1px solid
    rgb(255 255 255 / 55%);
}

.comparison__image {
  width: 100%;
  height: 100%;

  object-fit: cover;
}

.comparison__label {
  position: absolute;

  top: 0.8rem;

  display: inline-flex;

  align-items: center;
  justify-content: center;

  min-height: 26px;

  padding:
    0.3rem
    0.7rem;

  border-radius:
    var(--radius-sm);

  font-size: 0.68rem;

  font-weight:
    var(--weight-semibold);

  line-height: 1;
}

.comparison__label--before {
  left: 0.8rem;

  color: var(--color-white);

  background:
    rgb(17 32 45 / 78%);
}

.comparison__label--after {
  right: 0.8rem;

  color: var(--color-white);

  background:
    var(--color-green-700);
}

@media (max-width: 500px) {
  .comparison {
    grid-template-columns: 1fr;
  }

  .comparison__panel {
    aspect-ratio: 1.7 / 1;
  }

  .comparison__panel
  + .comparison__panel {
    border-top:
      1px solid
      rgb(255 255 255 / 55%);

    border-left: 0;
  }
}
</style>
