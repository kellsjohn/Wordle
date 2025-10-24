<template>
  <div class="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-16">
    <h1 class="text-2xl font-semibold text-gray-900">Sign in to Voltz</h1>
    <form @submit.prevent="onSubmit" class="mt-6 space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700">Email</label>
        <input v-model="email" type="email" required class="mt-1 w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700">Password</label>
        <input v-model="password" type="password" required class="mt-1 w-full border rounded px-3 py-2" />
      </div>
      <button class="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700" :disabled="loading">Sign in</button>
      <button type="button" @click="onGoogle" class="w-full border py-2 rounded hover:bg-gray-50">Sign in with Google (mock)</button>
      <p class="text-sm text-gray-600">Don't have an account? <router-link to="/signup" class="text-blue-600">Sign up</router-link></p>
      <p v-if="error" class="text-sm text-red-600">{{ error }}</p>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const { loading, error } = storeToRefs(auth)
const router = useRouter()

const email = ref('')
const password = ref('')

async function onSubmit() {
  try {
    await auth.signIn({ email: email.value, password: password.value })
    router.push('/')
  } catch {}
}

async function onGoogle() {
  await auth.googleSignIn()
  router.push('/')
}
</script>
