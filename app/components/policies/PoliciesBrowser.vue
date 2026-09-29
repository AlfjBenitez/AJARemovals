<script setup lang="ts">
import {
  ArrowRight,
  Building2,
  CalendarDays,
  ChevronDown,
  Cookie,
  CreditCard,
  FileText,
  Mail,
  MessageCircle,
  Phone,
  RefreshCcw,
  Shield,
} from '@lucide/vue'

import {
  companyDetails,
  policies,
} from '~/data/policies'
import type { PolicyIcon } from '~/data/policies'

const route = useRoute()
const expanded = ref(false)

const iconMap: Record<PolicyIcon, unknown> = {
  terms: FileText,
  booking: CalendarDays,
  refund: RefreshCcw,
  payment: CreditCard,
  privacy: Shield,
  cookie: Cookie,
  complaints: MessageCircle,
}

const active = computed(() => {
  const slug = route.hash.replace('#', '')

  return policies.find(policy => policy.slug === slug) ?? policies[0]
})

const sections = computed(() => {
  if (!active.value.preview || expanded.value)
    return active.value.sections

  return active.value.sections.slice(0, active.value.preview)
})

const canExpand = computed(() =>
  Boolean(active.value.preview)
  && !expanded.value
  && active.value.sections.length > (active.value.preview ?? 0),
)

function isActive(slug: string) {
  const hash = route.hash.replace('#', '')

  if (!hash)
    return slug === 'terms'

  return hash === slug
}

watch(
  () => route.hash,
  () => {
    expanded.value = false
  },
)

function showRest() {
  expanded.value = true
}
</script>

<template>
  <section
    id="policy-document"
    class="policy-browser"
  >
    <PageContainer class="policy-browser__layout">
      <aside class="policy-nav">
        <div class="policy-nav__card">
          <h2>Policies</h2>

          <nav aria-label="Policies">
            <NuxtLink
              v-for="policy in policies"
              :key="policy.slug"
              :to="`/policies#${policy.slug}`"
              :class="{ 'policy-nav__link--active': isActive(policy.slug) }"
              :aria-current="isActive(policy.slug) ? 'page' : undefined"
            >
              <component
                :is="iconMap[policy.icon]"
                :size="16"
                :stroke-width="1.75"
              />
              {{ policy.label }}
            </NuxtLink>
          </nav>
        </div>

        <div class="policy-help">
          <span>
            <Phone
              :size="16"
              :stroke-width="1.75"
            />
          </span>

          <h2>Need help?</h2>

          <p>
            If you have any questions about our policies, feel free to contact us.
          </p>

          <AppButton
            to="/contact"
            variant="outline"
            size="md"
          >
            Contact us

            <ArrowRight
              :size="16"
              :stroke-width="2"
            />
          </AppButton>
        </div>
      </aside>

      <article
        :id="active.slug"
        :aria-labelledby="`policy-${active.slug}`"
      >
        <p class="policy-doc__eyebrow">
          {{ active.eyebrow }}
        </p>

        <h2 :id="`policy-${active.slug}`">
          {{ active.title }}
        </h2>

        <p class="policy-doc__updated">
          Last updated: {{ active.updated }}
        </p>

        <p class="policy-doc__intro">
          {{ active.intro }}
        </p>

        <ol>
          <li
            v-for="(section, index) in sections"
            :key="section.title"
          >
            <span>{{ index + 1 }}</span>

            <div>
              <h3>{{ section.title }}</h3>

              <p
                v-for="paragraph in section.paragraphs"
                :key="paragraph"
              >
                {{ paragraph }}
              </p>

              <div
                v-if="section.company"
                class="company-card"
              >
                <Building2
                  :size="18"
                  :stroke-width="1.75"
                />

                <div>
                  <strong>{{ companyDetails.name }}</strong>
                  <p>{{ companyDetails.registration }}</p>
                  <p>{{ companyDetails.office }}</p>
                  <p>
                    <Mail
                      :size="14"
                      :stroke-width="1.75"
                    />
                    {{ companyDetails.email }}
                  </p>
                  <p>
                    <Phone
                      :size="14"
                      :stroke-width="1.75"
                    />
                    {{ companyDetails.phone }}
                  </p>
                </div>
              </div>
            </div>
          </li>
        </ol>

        <button
          v-if="canExpand"
          type="button"
          class="policy-doc__more"
          @click="showRest"
        >
          Continue reading

          <ChevronDown
            :size="16"
            :stroke-width="2"
          />
        </button>
      </article>
    </PageContainer>
  </section>
</template>

<style scoped>
.policy-browser {
  scroll-margin-top: 1rem;

  background: var(--color-neutral-50);
}

.policy-browser__layout {
  display: grid;

  grid-template-columns:
    minmax(230px, 280px)
    minmax(0, 1fr);

  align-items: start;

  gap: 1.25rem;

  padding-block:
    clamp(
      1.5rem,
      2.5vw,
      2.25rem
    );
}

.policy-nav {
  position: sticky;

  top: 1rem;

  display: grid;

  gap: 0.85rem;
}

.policy-nav__card,
.policy-help,
.policy-browser article {
  background: var(--color-white);

  border:
    1px solid
    rgb(7 27 44 / 7%);

  border-radius: 16px;
}

.policy-nav__card,
.policy-help {
  padding: 0.9rem;
}

.policy-nav h2,
.policy-help h2 {
  color: var(--color-navy-950);

  font-size: 0.95rem;
  font-weight: var(--weight-semibold);
}

.policy-nav nav {
  display: grid;

  gap: 0.25rem;

  margin-top: 0.65rem;
}

.policy-nav a {
  display: flex;

  align-items: center;

  gap: 0.55rem;

  min-height: 40px;

  padding: 0.45rem 0.6rem;

  color: var(--color-navy-900);

  font-size: 0.86rem;

  border-radius: 10px;
}

.policy-nav__link--active {
  color: var(--color-green-900);

  font-weight: var(--weight-semibold);

  background: var(--color-green-50);
}

.policy-help {
  text-align: left;
}

.policy-help > span {
  display: grid;

  place-items: center;

  width: 34px;
  height: 34px;

  margin-bottom: 0.55rem;

  color: var(--color-green-700);

  background: var(--color-green-100);

  border-radius: var(--radius-pill);
}

.policy-help p {
  margin:
    0.35rem
    0
    0.8rem;

  color: var(--color-neutral-600);

  font-size: 0.8rem;

  line-height: 1.45;
}

.policy-browser article {
  padding:
    clamp(
      1.1rem,
      2vw,
      1.6rem
    );
}

.policy-doc__eyebrow {
  color: var(--color-green-800);

  font-size: 0.72rem;
  font-weight: var(--weight-semibold);

  letter-spacing: 0.06em;

  text-transform: uppercase;
}

.policy-browser h2 {
  margin-top: 0.3rem;

  color: var(--color-navy-950);

  font-size:
    clamp(
      1.7rem,
      2.3vw,
      2.1rem
    );

  font-weight: var(--weight-semibold);

  letter-spacing: -0.04em;
}

.policy-doc__updated {
  margin-top: 0.35rem;

  color: var(--color-neutral-500);

  font-size: 0.8rem;
}

.policy-doc__intro {
  margin-top: 0.8rem;

  color: var(--color-neutral-700);

  font-size: 0.95rem;

  line-height: 1.55;
}

.policy-browser ol {
  display: grid;

  gap: 1.15rem;

  margin-top: 1.25rem;
}

.policy-browser li {
  display: grid;

  grid-template-columns:
    28px
    minmax(0, 1fr);

  gap: 0.75rem;
}

.policy-browser li > span {
  display: grid;

  place-items: center;

  width: 28px;
  height: 28px;

  color: var(--color-green-800);

  font-size: 0.8rem;
  font-weight: var(--weight-semibold);

  background: var(--color-green-100);

  border-radius: var(--radius-pill);
}

.policy-browser h3 {
  color: var(--color-navy-950);

  font-size: 1rem;
  font-weight: var(--weight-semibold);
}

.policy-browser li p {
  margin-top: 0.35rem;

  color: var(--color-neutral-700);

  font-size: 0.92rem;

  line-height: 1.55;
}

.company-card {
  display: flex;

  gap: 0.7rem;

  margin-top: 0.75rem;

  padding: 0.85rem;

  background: var(--color-neutral-50);

  border-radius: 12px;
}

.company-card svg {
  flex: 0 0 auto;

  color: var(--color-green-700);
}

.company-card strong {
  color: var(--color-navy-950);

  font-size: 0.92rem;
}

.company-card p {
  display: flex;

  align-items: center;

  gap: 0.35rem;

  margin-top: 0.2rem;

  font-size: 0.8rem;
}

.policy-doc__more {
  display: inline-flex;

  align-items: center;

  gap: 0.35rem;

  min-height: 42px;

  margin-top: 1.2rem;

  padding: 0.55rem 0.95rem;

  color: var(--color-green-900);

  font: inherit;
  font-size: 0.88rem;
  font-weight: var(--weight-semibold);

  background: var(--color-white);

  border:
    1px solid
    var(--color-green-700);

  border-radius: 10px;

  cursor: pointer;
}

.policy-doc__more:hover {
  background: var(--color-green-50);
}

@media (max-width: 860px) {
  .policy-browser__layout {
    grid-template-columns: 1fr;
  }

  .policy-nav {
    position: static;
  }
}
</style>
