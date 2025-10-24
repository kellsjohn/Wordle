<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <h1 class="text-2xl font-semibold text-gray-900">Products</h1>
    <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <article v-for="p in products" :key="p.id" class="border rounded-lg overflow-hidden flex flex-col">
        <img :src="p.imageUrl" :alt="p.name" class="h-48 w-full object-cover">
        <div class="p-4 flex-1 flex flex-col">
          <h3 class="font-semibold text-gray-900">{{ p.name }}</h3>
          <p class="text-sm text-gray-600 mt-1 line-clamp-2">{{ p.description }}</p>
          <div class="mt-auto flex items-center justify-between">
            <div class="font-semibold">₹{{ (p.price/100).toFixed(2) }}</div>
            <router-link :to="`/products/${p.id}`" class="text-blue-600 hover:underline">View</router-link>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useProductsStore } from '../stores/products'

const store = useProductsStore()
const { products } = storeToRefs(store)

onMounted(() => store.fetchAll())
</script>
