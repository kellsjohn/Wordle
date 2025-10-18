<template lang="pug">
div.min-h-screen.flex.flex-col(class="bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100")
  NavBar
  main.flex-1.px-6.py-10
    router-view
  SiteFooter
</template>

<script setup>
import NavBar from "./components/NavBar.vue";
import SiteFooter from "./components/SiteFooter.vue";
</script>
