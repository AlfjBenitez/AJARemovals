<template>
  <div class="site-shell">
    <SiteHeader />

    <main>
      <slot />
    </main>
  </div>
</template>

<style scoped>
.site-shell {
  min-height: 100vh;
}
</style>
