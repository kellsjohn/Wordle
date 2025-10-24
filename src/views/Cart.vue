<template lang="pug">
section.max-w-6xl.mx-auto.px-4.py-6
  Navbar
  h2.text-xl.font-semibold.text-slate-800.mb-4 Your cart
  .bg-white.rounded-lg.shadow.divide-y(v-if='cart.hasItems')
    .p-4.flex.items-center.justify-between(v-for='it in cart.items' :key='it.id')
      .
        h3.text-slate-800.font-medium {{ it.name }}
        p.text-slate-500.text-sm ${{ it.price.toFixed(2) }} each
      .flex.items-center.gap-3
        QuantityInput(:model-value='it.qty' @update:model-value='(v)=> cart.updateQty(it.id, v)')
        button(@click='cart.remove(it.id)' class='text-red-600 hover:text-red-700') Remove
    .p-4.flex.items-center.justify-between
      span.text-slate-700.font-medium Subtotal
      span.text-slate-800.font-semibold ${{ cart.subtotal.toFixed(2) }}
    .p-4.flex.justify-end
      router-link(to='/checkout' class='bg-indigo-600 text-white font-medium rounded-md px-4 py-2') Checkout
  .text-slate-600(v-else) Your cart is empty.
</template>

<script setup>
import Navbar from '../components/Navbar.vue';
import QuantityInput from '../components/QuantityInput.vue';
import { useCartStore } from '../stores/cart';
const cart = useCartStore();
</script>
