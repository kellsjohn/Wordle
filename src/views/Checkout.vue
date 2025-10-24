<template>
  <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <h1 class="text-2xl font-semibold text-gray-900">Checkout</h1>
    <form @submit.prevent="onSubmit" class="mt-6 grid grid-cols-1 gap-6">
      <div>
        <label class="block text-sm font-medium text-gray-700">Email</label>
        <input v-model="contactEmail" type="email" required class="mt-1 w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700">Shipping Address</label>
        <textarea v-model="shipping" rows="3" class="mt-1 w-full border rounded px-3 py-2"></textarea>
      </div>
      <button class="bg-blue-600 text-white py-2 rounded hover:bg-blue-700" :disabled="submitting || !items.length">
        {{ submitting ? 'Placing order...' : 'Place order' }}
      </button>
      <p v-if="message" class="text-green-700 text-sm">{{ message }}</p>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { api } from '../utils/api'
import { useAuthStore } from '../stores/auth'

const cart = useCartStore()
const { items } = storeToRefs(cart)
const contactEmail = ref('')
const shipping = ref('')
const submitting = ref(false)
const message = ref('')
const router = useRouter()
const auth = useAuthStore()

async function onSubmit() {
  submitting.value = true
  try {
    const order = await api.placeOrder({
      items: items.value.map(i => ({ productId: i.product.id, quantity: i.quantity })),
      shipping: { address: shipping.value },
      contactEmail: contactEmail.value || auth.user?.email,
    })
    message.value = `Order #${order.id} placed!`
    cart.clear()
    setTimeout(() => router.push('/'), 1200)
  } catch (e) {
    message.value = e.message || 'Failed to place order'
  } finally {
    submitting.value = false
  }
}
</script>
