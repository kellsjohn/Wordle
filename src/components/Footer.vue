<template>
  <footer class="mt-20 border-t border-gray-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-gray-600">
      <div>
        <div class="flex items-center gap-2 font-semibold text-gray-900">
          <span class="inline-flex h-8 w-8 items-center justify-center rounded bg-blue-600 text-white font-bold">V</span>
          <span>Voltz</span>
        </div>
        <p class="mt-3">Powering homes and industries with reliable inverters and smart water level controllers.</p>
      </div>
      <div>
        <h3 class="font-semibold text-gray-900 mb-3">Products</h3>
        <ul class="space-y-2">
          <li><router-link class="hover:text-blue-600" to="/products">Inverters</router-link></li>
          <li><router-link class="hover:text-blue-600" to="/products">Water Level Controllers</router-link></li>
        </ul>
      </div>
      <div>
        <h3 class="font-semibold text-gray-900 mb-3">Support</h3>
        <ul class="space-y-2">
          <li><router-link class="hover:text-blue-600" to="/service">Book Service</router-link></li>
          <li><a class="hover:text-blue-600" href="mailto:support@voltz.com">support@voltz.com</a></li>
        </ul>
      </div>
    </div>
    <div class="text-center text-xs text-gray-500 py-4">© {{ new Date().getFullYear() }} Voltz. All rights reserved.</div>
  </footer>
</template>

<script setup>
</script>
