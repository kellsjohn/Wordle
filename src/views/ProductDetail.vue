<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" v-if="product">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
      <img :src="product.imageUrl" :alt="product.name" class="w-full rounded-lg object-cover max-h-[480px]">
      <div>
        <h1 class="text-3xl font-bold text-gray-900">{{ product.name }}</h1>
        <div class="mt-2 text-lg font-semibold">₹{{ (product.price/100).toFixed(2) }}</div>
        <p class="mt-4 text-gray-600">{{ product.description }}</p>
        <div class="mt-6 flex gap-3">
          <button @click="addToCart()" class="px-5 py-3 bg-blue-600 text-white rounded hover:bg-blue-700">Add to cart</button>
          <router-link to="/cart" class="px-5 py-3 border border-gray-300 rounded hover:bg-gray-50">Go to cart</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProductsStore } from '../stores/products'
import { useCartStore } from '../stores/cart'

const route = useRoute()
const store = useProductsStore()
const cart = useCartStore()
const product = ref(null)

onMounted(async () => {
  product.value = await store.fetchOne(route.params.id)
})

function addToCart() {
  if (product.value) cart.add(product.value, 1)
}
</script>
