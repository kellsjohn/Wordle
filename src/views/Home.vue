<template>
  <section class="bg-gradient-to-b from-blue-50 to-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
      <div>
        <h1 class="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">Power for every need. Smart control for every drop.</h1>
        <p class="mt-4 text-gray-600">Voltz delivers high-efficiency inverters and intelligent water level controllers for homes and industries.</p>
        <div class="mt-6 flex gap-3">
          <router-link to="/products" class="px-5 py-3 bg-blue-600 text-white rounded hover:bg-blue-700">Shop Products</router-link>
          <router-link to="/service" class="px-5 py-3 border border-gray-300 rounded hover:bg-gray-50">Book Service</router-link>
        </div>
      </div>
      <div class="relative">
        <img class="rounded-xl shadow-lg" src="https://images.unsplash.com/photo-1581094794329-c8112e06a409?q=80&w=1400" alt="Inverter" />
        <div class="absolute -bottom-6 -left-6 bg-white rounded-lg shadow p-4 w-56">
          <div class="text-sm font-semibold">Trusted by 10k+ customers</div>
          <div class="text-xs text-gray-500">High uptime. Low maintenance.</div>
        </div>
      </div>
    </div>
  </section>

  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
    <h2 class="text-2xl font-semibold text-gray-900">Featured Products</h2>
    <ProductsGrid class="mt-6" limit="4" />
  </section>
</template>

<script setup>
import ProductsGrid from './Products.vue'
</script>
