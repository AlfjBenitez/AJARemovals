<script setup lang="ts">
import {
  ArrowRight,
  Menu,
  X,
} from '@lucide/vue'

import { navigation } from '~/data/navigation'

const route = useRoute()

const menuOpen = ref(false)

function isActive(path: string) {
  return route.path === path
}

function closeMenu() {
  menuOpen.value = false
}
</script>

<template>
  <header class="site-header">
    <PageContainer>
      <div class="site-header__inner">
        <NuxtLink
          to="/"
          class="brand"
          aria-label="AJA Removals home"
          @click="closeMenu"
        >
          <div class="brand__main">
            <span class="brand__aja">
              AJA
            </span>

            <span class="brand__removals">
              Removals
            </span>
          </div>

          <span class="brand__tagline">
            Cleaning &amp; Property Services
          </span>
        </NuxtLink>

        <nav
          class="desktop-nav"
          aria-label="Primary navigation"
        >
          <NuxtLink
            v-for="item in navigation"
            :key="item.to"
            :to="item.to"
            class="desktop-nav__link"
            :class="{
              'desktop-nav__link--active':
                isActive(item.to),
            }"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>

        <div class="site-header__actions">
          <AppButton
            to="/quote"
            size="md"
            class="quote-button"
          >
            Get a Quote

            <ArrowRight
              :size="17"
              :stroke-width="2"
            />
          </AppButton>

          <button
            class="menu-button"
            type="button"
            :aria-expanded="menuOpen"
            aria-label="Toggle navigation menu"
            @click="menuOpen = !menuOpen"
          >
            <X
              v-if="menuOpen"
              :size="24"
            />

            <Menu
              v-else
              :size="24"
            />
          </button>
        </div>
      </div>

      <nav
        v-if="menuOpen"
        class="mobile-nav"
        aria-label="Mobile navigation"
      >
        <NuxtLink
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
          class="mobile-nav__link"
          :class="{
            'mobile-nav__link--active':
              isActive(item.to),
          }"
          @click="closeMenu"
        >
          {{ item.label }}
        </NuxtLink>

        <AppButton
          to="/quote"
          class="mobile-nav__cta"
          @click="closeMenu"
        >
          Get a Quote

          <ArrowRight
            :size="17"
            :stroke-width="2"
          />
        </AppButton>
      </nav>
    </PageContainer>
  </header>
</template>

<style scoped>
.site-header {
  position: relative;
  z-index: 50;

  width: 100%;

  background: var(--color-white);

  border-bottom:
    1px solid rgb(7 27 44 / 5%);
}

.site-header__inner {
  display: grid;

  grid-template-columns:
    auto
    1fr
    auto;

  align-items: center;

  min-height: 60px;

  gap: var(--space-10);
}

/* ---------------------------------
   Brand
---------------------------------- */

.brand {
  display: inline-flex;

  flex-direction: column;
  align-items: flex-start;

  flex-shrink: 0;

  line-height: 1;
}

.brand__main {
  display: flex;
  align-items: baseline;
}

.brand__aja {
  color: var(--color-navy-950);

  font-size: 2.25rem;
  font-weight: var(--weight-bold);

  line-height: 0.9;

  letter-spacing: -0.07em;
}

.brand__removals {
  margin-left: 0.2rem;

  color: var(--color-green-700);

  font-size: 1.48rem;
  font-weight: var(--weight-medium);

  line-height: 1;

  letter-spacing: -0.045em;
}

.brand__tagline {
  margin-top: 0.2rem;
  margin-left: 0.12rem;

  color: var(--color-neutral-700);

  font-size: 0.44rem;
  font-weight: var(--weight-semibold);

  line-height: 1;

  letter-spacing: 0.035em;

  text-transform: uppercase;
}

/* ---------------------------------
   Desktop navigation
---------------------------------- */

.desktop-nav {
  display: flex;

  justify-content: center;
  align-items: stretch;

  height: 100%;

  gap: var(--space-6);
}

.desktop-nav__link {
  position: relative;

  display: flex;

  align-items: center;

  min-height: 60px;

  color: var(--color-neutral-800);

  font-size: 0.875rem;
  font-weight: var(--weight-medium);

  white-space: nowrap;

  transition:
    color
    var(--transition-fast);
}

.desktop-nav__link:hover {
  color: var(--color-green-800);
}

.desktop-nav__link::after {
  position: absolute;

  right: 0;
  bottom: 10px;
  left: 0;

  height: 2px;

  content: '';

  background: var(--color-green-700);

  transform: scaleX(0);

  transform-origin: center;

  transition:
    transform
    var(--transition-fast);
}

.desktop-nav__link--active {
  color: var(--color-green-900);
}

.desktop-nav__link--active::after {
  transform: scaleX(1);
}

/* ---------------------------------
   Header actions
---------------------------------- */

.site-header__actions {
  display: flex;

  align-items: center;

  gap: var(--space-3);
}

.quote-button {
  min-height: 38px;

  padding-inline: 0.95rem;

  white-space: nowrap;
}

.menu-button {
  display: none;

  place-items: center;

  width: 44px;
  height: 44px;

  padding: 0;

  color: var(--color-text);

  background: transparent;

  border-radius: var(--radius-md);

  cursor: pointer;

  transition:
    background-color
    var(--transition-fast);
}

.menu-button:hover {
  background: var(--color-green-50);
}

.menu-button:focus-visible {
  outline:
    3px solid
    var(--color-green-200);

  outline-offset: 2px;
}

/* ---------------------------------
   Mobile navigation
---------------------------------- */

.mobile-nav {
  display: none;
}

/* ---------------------------------
   Slightly compressed desktop
---------------------------------- */

@media (max-width: 1100px) {
  .site-header__inner {
    gap: var(--space-6);
  }

  .desktop-nav {
    gap: var(--space-5);
  }

  .desktop-nav__link {
    font-size: 0.8125rem;
  }

  .brand__aja {
    font-size: 2.05rem;
  }

  .brand__removals {
    font-size: 1.35rem;
  }

  .quote-button {
    padding-inline: 1.1rem;
  }
}

/* ---------------------------------
   Mobile / tablet
---------------------------------- */

@media (max-width: 900px) {
  .site-header__inner {
    display: flex;

    justify-content: space-between;

    min-height: 70px;
  }

  .desktop-nav,
  .quote-button {
    display: none;
  }

  .menu-button {
    display: grid;
  }

  .mobile-nav {
    display: grid;

    padding-block:
      var(--space-4)
      var(--space-6);

    border-top:
      1px solid
      var(--color-border);
  }

  .mobile-nav__link {
    display: flex;

    align-items: center;

    min-height: 48px;

    color: var(--color-neutral-800);

    font-size: var(--font-size-sm);
    font-weight: var(--weight-medium);

    border-bottom:
      1px solid
      var(--color-neutral-100);
  }

  .mobile-nav__link:hover {
    color: var(--color-green-800);
  }

  .mobile-nav__link--active {
    color: var(--color-green-800);
  }

  .mobile-nav__cta {
    width: 100%;

    margin-top: var(--space-5);
  }
}

/* ---------------------------------
   Small mobile
---------------------------------- */

@media (max-width: 480px) {
  .site-header__inner {
    min-height: 66px;
  }

  .brand__aja {
    font-size: 1.75rem;
  }

  .brand__removals {
    font-size: 1.15rem;
  }

  .brand__tagline {
    font-size: 0.42rem;
  }
}
</style>
