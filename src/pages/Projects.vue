<template lang="pug">
section
  .max-w-6xl.mx-auto.px-4
    header.flex.items-end.justify-between.gap-4.mb-8
      div
        h2.text-3xl.font-bold.tracking-tight Projects
        p(class="text-neutral-600 dark:text-neutral-400") Explore selected work and experiments.
      RouterLink.text-sm(:to="{ name: 'home' }" class="text-brand-600 dark:text-brand-400 hover:underline") ← Back
    .grid.gap-6(class="sm:grid-cols-2 lg:grid-cols-3")
      article(v-for="p in projects" :key="p.title" class="group relative rounded-2xl border overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all" :class="'border-neutral-200/60 dark:border-neutral-800/60 bg-white/60 dark:bg-neutral-900/60'")
        .aspect-video.bg-gradient-to-br(:class="p.gradient")
        .p-4
          h3.text-lg.font-semibold.mb-1 {{ p.title }}
          p.text-sm.mb-3(class="text-neutral-600 dark:text-neutral-400") {{ p.description }}
          ul.flex.flex-wrap.gap-2.text-xs.text-neutral-500
            li(v-for="t in p.tags" :key="t" class="px-2 py-1 rounded-md bg-neutral-100 dark:bg-neutral-800") {{ t }}
        a.absolute.inset-0(:href="p.href" target="_blank" rel="noopener")
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const projects = ref([
  {
    title: 'Interactive Wordle Clone',
    description: 'A clean, keyboard-accessible puzzle built with Vue and Kaboom.',
    tags: ['Vue', 'Kaboom', 'Accessibility'],
    href: 'https://example.com',
    gradient: 'from-brand-600/30 to-brand-400/30',
  },
  {
    title: 'Design System Starter',
    description: 'Tailwind-first components, tokens, and theming boilerplate.',
    tags: ['Tailwind', 'Design'],
    href: 'https://example.com',
    gradient: 'from-fuchsia-500/30 to-rose-400/30',
  },
  {
    title: 'Charts Playground',
    description: 'SVG-based charts and micro-interactions with Vue reactivity.',
    tags: ['Vue', 'SVG'],
    href: 'https://example.com',
    gradient: 'from-emerald-500/30 to-teal-400/30',
  },
])
</script>
