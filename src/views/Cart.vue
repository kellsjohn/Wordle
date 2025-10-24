<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <h1 class="text-2xl font-semibold text-gray-900">Your Cart</h1>
    <div v-if="!items.length" class="mt-6 text-gray-600">Your cart is empty.</div>
    <div v-else class="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div class="lg:col-span-2 space-y-4">
        <div v-for="item in items" :key="item.product.id" class="border rounded p-4 flex items-center gap-4">
          <img :src="item.product.imageUrl" :alt="item.product.name" class="w-24 h-24 object-cover rounded" />
          <div class="flex-1">
            <div class="font-semibold">{{ item.product.name }}</div>
            <div class="text-sm text-gray-600">₹{{ (item.product.price/100).toFixed(2) }}</div>
          </div>
          <input type="number" min="1" v-model.number="item.quantity" @change="update(item)" class="w-20 border rounded px-2 py-1" />
          <button @click="remove(item.product.id)" class="text-sm text-red-600">Remove</button>
        </div>
      </div>
      <div class="border rounded p-4 h-fit">
        <div class="flex justify-between"><span>Subtotal</span><span>₹{{ (totalCents/100).toFixed(2) }}</span></div>
        <router-link to="/checkout" class="block mt-4 w-full text-center bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Checkout</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useCartStore } from '../stores/cart'

const cart = useCartStore()
const { items, totalCents } = storeToRefs(cart)

function remove(id) { cart.remove(id) }
function update(item) { cart.setQuantity(item.product.id, item.quantity) }
</script>
