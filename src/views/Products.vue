<template lang="pug">
section.max-w-6xl.mx-auto.px-4.py-6
  Navbar
  header.flex.items-center.justify-between.mb-6
    h2.text-xl.font-semibold.text-slate-800 Products
    .flex.gap-2
      span(v-for='cat in categories' :key='cat' class='px-2 py-1 text-xs rounded bg-slate-100 text-slate-600') {{ cat }}
  .grid(class='gap-4 grid-cols-1 sm:grid-cols-2')
    ProductCard(v-for='p in products.products' :key='p.id' :product='p' @added='onAdded')
</template>

<script setup>
import { computed, onMounted } from 'vue';
import Navbar from '../components/Navbar.vue';
import ProductCard from '../components/ProductCard.vue';
import { useProductsStore } from '../stores/products';

const products = useProductsStore();

onMounted(() => {
  products.fetchProducts();
});

const categories = computed(() => Array.from(new Set(products.products.map(p => p.category))));

function onAdded() { /* toast could go here */ }
</script>
