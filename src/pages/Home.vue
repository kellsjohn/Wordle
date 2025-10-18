<template lang="pug">
section
  .max-w-6xl.mx-auto.px-4
    .grid.items-center(class="md:grid-cols-12 gap-10")
      div(class="md:col-span-7")
        h1.text-4xl.font-extrabold.leading-tight.tracking-tight.mb-5(class="sm:text-5xl")
          | Hi, I'm 
          span(class="text-brand-600 dark:text-brand-400") You
        p.text-lg.max-w-prose.mb-8(class="text-neutral-700 dark:text-neutral-300")
          | I build delightful web experiences with Vue, TypeScript, and modern tooling. Here's a quick look at my work and what I enjoy crafting.
        .flex.flex-wrap.items-center.gap-3
          RouterLink.inline-flex.items-center.justify-center.px-5.py-3.rounded-xl.text-white.transition-shadow.shadow-sm(:to="{ name: 'projects' }" class="bg-brand-600 hover:bg-brand-700 shadow-brand-600/30") View Projects
          RouterLink.inline-flex.items-center.justify-center.px-5.py-3.rounded-xl.border.transition-colors(:to="{ name: 'about' }" class="border-neutral-300 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800") Learn More
        .mt-10.flex.flex-wrap.gap-2.text-xs(class="text-neutral-500 dark:text-neutral-400")
          span.inline-flex.items-center.gap-1.px-2.py-1.rounded-md(class="bg-neutral-100 dark:bg-neutral-800") HTML
          span.inline-flex.items-center.gap-1.px-2.py-1.rounded-md(class="bg-neutral-100 dark:bg-neutral-800") CSS
          span.inline-flex.items-center.gap-1.px-2.py-1.rounded-md(class="bg-neutral-100 dark:bg-neutral-800") JavaScript
          span.inline-flex.items-center.gap-1.px-2.py-1.rounded-md(class="bg-neutral-100 dark:bg-neutral-800") Vue
          span.inline-flex.items-center.gap-1.px-2.py-1.rounded-md(class="bg-neutral-100 dark:bg-neutral-800") Tailwind
      div.order-first(class="md:col-span-5 md:order-none")
        .relative
          .absolute.inset-0.bg-gradient-to-br.blur-3xl.rounded-3xl(class="from-brand-600/30 to-brand-400/30")
          .relative.aspect-square.rounded-3xl.border.flex.items-center.justify-center.overflow-hidden(class="border-neutral-200/60 dark:border-neutral-800/60 bg-white/60 dark:bg-neutral-900/60")
            svg.w-2/3.h-2/3(viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg")
              defs
                linearGradient#grad(x1="0" y1="0" x2="1" y2="1")
                  stop(offset="0%" stop-color="currentColor" stop-opacity="0.9")
                  stop(offset="100%" stop-color="currentColor" stop-opacity="0.3")
              circle(cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="4" class="text-brand-600")
              path(d="M10,60 C30,20 70,100 90,40" fill="none" stroke="currentColor" stroke-width="2" class="text-brand-400")
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>
