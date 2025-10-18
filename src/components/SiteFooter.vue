<template lang="pug">
footer.border-t.py-10(class="border-neutral-200/60 dark:border-neutral-800/60")
  .max-w-6xl.mx-auto.px-4.grid.grid-cols-1.gap-6(class="md:grid-cols-2")
    div
      p.text-sm(class="text-neutral-600 dark:text-neutral-400") © {{ new Date().getFullYear() }} MySite. All rights reserved.
    ul.flex.items-center.gap-3(class="justify-start md:justify-end")
      li
        a.transition-colors(href="https://github.com" target="_blank" rel="noopener" class="hover:text-brand-600 dark:hover:text-brand-400") GitHub
      li
        a.transition-colors(href="https://www.linkedin.com" target="_blank" rel="noopener" class="hover:text-brand-600 dark:hover:text-brand-400") LinkedIn
      li
        a.transition-colors(href="mailto:hello@example.com" class="hover:text-brand-600 dark:hover:text-brand-400") Email
</template>

<script setup>
</script>
