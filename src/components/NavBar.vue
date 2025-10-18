<template lang="pug">
header.sticky.top-0.z-40.backdrop-blur.border-b(class="supports-backdrop-blur:bg-white/60 dark:supports-backdrop-blur:bg-neutral-900/60 border-neutral-200/60 dark:border-neutral-800/60")
  nav.max-w-6xl.mx-auto.flex.items-center.justify-between.px-4.py-3
    a.text-xl.font-extrabold.tracking-tight(href="/" class="text-brand-700 dark:text-brand-400")
      | My
      span.text-brand-500 Site
    div.flex.items-center.gap-1
      button(@click="toggleDark" :aria-label="isDark ? 'Switch to light' : 'Switch to dark'")
        span.inline-flex.items-center.justify-center.w-9.h-9.rounded-lg.border.transition-colors(class="border-neutral-200/70 dark:border-neutral-800/70 bg-white/60 dark:bg-neutral-900/60 hover:bg-neutral-50 dark:hover:bg-neutral-800")
          svg(v-if="!isDark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5")
            path(d="M12 2a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1Zm0 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm10-5a1 1 0 0 1-1 1h-2a1 1 0 1 1 0-2h2a1 1 0 0 1 1 1ZM5 12a1 1 0 0 1-1 1H2a1 1 0 1 1 0-2h2a1 1 0 0 1 1 1Zm.636 7.364a1 1 0 0 1 1.414 0l1.414 1.414a1 1 0 1 1-1.414 1.414L5.636 20.78a1 1 0 0 1 0-1.414ZM18.95 3.05a1 1 0 1 1 1.414 1.414L18.95 5.879a1 1 0 0 1-1.414-1.414L18.95 3.05ZM3.05 5.05A1 1 0 0 1 4.465 3.636L5.88 5.05A1 1 0 0 1 4.465 6.465L3.05 5.05Zm14.486 14.486a1 1 0 0 1 1.414 0l1.414 1.414a1 1 0 0 1-1.414 1.414L17.536 20.95a1 1 0 0 1 0-1.414Z")
          svg(v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5")
            path(d="M21.64 13a9 9 0 1 1-10.63-10.63 1 1 0 0 1 1.11.27 1 1 0 0 1 .18 1.15A7 7 0 0 0 19 14.7a7.09 7.09 0 0 0 1.1-.09 1 1 0 0 1 1.15.18 1 1 0 0 1 .27 1.11A8.87 8.87 0 0 1 21.64 13Z")
    ul.hidden.items-center.gap-1(class="md:flex")
      li
        RouterLink.nav-link(:to="{ name: 'home' }") Home
      li
        RouterLink.nav-link(:to="{ name: 'projects' }") Projects
      li
        RouterLink.nav-link(:to="{ name: 'about' }") About
      li
        RouterLink.nav-link(:to="{ name: 'contact' }") Contact
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

const isDark = ref(false)

function setHtmlDarkClass(dark) {
  const root = document.documentElement
  root.classList.toggle('dark', dark)
}

function toggleDark() {
  isDark.value = !isDark.value
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
  setHtmlDarkClass(isDark.value)
}

onMounted(() => {
  const saved = localStorage.getItem('theme')
  isDark.value = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  setHtmlDarkClass(isDark.value)
})
</script>

<style scoped>
.nav-link {
  @apply px-3 py-2 rounded-lg text-sm font-medium text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 transition-colors;
}
.dark .nav-link {
  @apply text-neutral-300 hover:text-white hover:bg-neutral-800;
}
.router-link-active.nav-link {
  @apply text-brand-700 bg-brand-50/60;
}
.dark .router-link-active.nav-link {
  @apply text-brand-400 bg-brand-900/20;
}
</style>
