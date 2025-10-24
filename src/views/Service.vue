<template>
  <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <h1 class="text-2xl font-semibold text-gray-900">Book a Service</h1>
    <form @submit.prevent="onSubmit" class="mt-6 grid grid-cols-1 gap-6">
      <div>
        <label class="block text-sm font-medium text-gray-700">Name</label>
        <input v-model="name" type="text" required class="mt-1 w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700">Email</label>
        <input v-model="email" type="email" required class="mt-1 w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700">Phone</label>
        <input v-model="phone" type="tel" class="mt-1 w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700">Product Type</label>
        <select v-model="productType" class="mt-1 w-full border rounded px-3 py-2">
          <option value="INVERTER">Inverter</option>
          <option value="WATER_CONTROLLER">Water Level Controller</option>
        </select>
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700">Issue Description</label>
        <textarea v-model="issueDescription" rows="3" class="mt-1 w-full border rounded px-3 py-2"></textarea>
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700">Preferred Date</label>
        <input v-model="preferredDate" type="date" class="mt-1 w-full border rounded px-3 py-2" />
      </div>
      <button class="bg-blue-600 text-white py-2 rounded hover:bg-blue-700" :disabled="submitting">
        {{ submitting ? 'Booking...' : 'Book Service' }}
      </button>
      <p v-if="message" class="text-green-700 text-sm">{{ message }}</p>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { api } from '../utils/api'

const name = ref('')
const email = ref('')
const phone = ref('')
const productType = ref('INVERTER')
const issueDescription = ref('')
const preferredDate = ref('')
const submitting = ref(false)
const message = ref('')

async function onSubmit() {
  submitting.value = true
  try {
    const booking = await api.bookService({
      name: name.value,
      email: email.value,
      phone: phone.value,
      productType: productType.value,
      issueDescription: issueDescription.value,
      preferredDate: preferredDate.value,
    })
    message.value = `Service request #${booking.id} created!`
    name.value = email.value = phone.value = issueDescription.value = preferredDate.value = ''
    productType.value = 'INVERTER'
  } catch (e) {
    message.value = e.message || 'Failed to book service'
  } finally {
    submitting.value = false
  }
}
</script>
