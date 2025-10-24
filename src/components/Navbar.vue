<template>
  <header class="sticky top-0 z-30 bg-white/70 backdrop-blur border-b border-gray-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <router-link to="/" class="flex items-center gap-2 font-semibold text-gray-900">
        <span class="inline-flex h-8 w-8 items-center justify-center rounded bg-blue-600 text-white font-bold">V</span>
        <span>Voltz</span>
      </router-link>
      <nav class="hidden md:flex items-center gap-6 text-sm">
        <router-link class="hover:text-blue-600" to="/products">Products</router-link>
        <router-link class="hover:text-blue-600" to="/service">Book Service</router-link>
      </nav>
      <div class="flex items-center gap-3">
        <router-link to="/cart" class="relative inline-flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 100 6 3 3 0 000-6zm9 0a3 3 0 100 6 3 3 0 000-6zM3.75 6h15.9a.75.75 0 01.728.568l1.35 5.4a.75.75 0 01-.728.932H7.208m0 0L5.106 5.272M7.207 12.9l-1.5-6" />
          </svg>
          <span v-if="cartCount" class="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full px-1">{{ cartCount }}</span>
        </router-link>
        <div v-if="!isAuthenticated" class="flex items-center gap-2">
          <router-link to="/signin" class="text-sm text-gray-700 hover:text-blue-600">Sign in</router-link>
          <router-link to="/signup" class="text-sm text-white bg-blue-600 hover:bg-blue-700 rounded px-3 py-1.5">Sign up</router-link>
        </div>
        <div v-else class="flex items-center gap-3">
          <span class="text-sm text-gray-700">Hi, {{ user?.name }}</span>
          <button @click="logout" class="text-sm text-gray-700 hover:text-blue-600">Logout</button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useAuthStore } from '../stores/auth'
import { useCartStore } from '../stores/cart'

const auth = useAuthStore()
const cart = useCartStore()
const { user, isAuthenticated } = storeToRefs(auth)
const { count: cartCount } = storeToRefs(cart)

function logout() {
  auth.signOut()
}
</script>
