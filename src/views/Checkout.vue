<template lang="pug">
section.max-w-3xl.mx-auto.px-4.py-6
  Navbar
  h2.text-xl.font-semibold.text-slate-800.mb-4 Checkout
  form.space-y-4(@submit.prevent='onPlaceOrder')
    .grid(class='grid-cols-1 md:grid-cols-2 gap-4')
      .space-y-2
        label.block.text-sm.text-slate-600(for='name') Full name
        input#name(v-model='name' required placeholder='Jane Doe' class='w-full border border-slate-300 rounded-md px-3 py-2')
      .space-y-2
        label.block.text-sm.text-slate-600(for='email') Email
        input#email(v-model='email' required placeholder='jane@example.com' class='w-full border border-slate-300 rounded-md px-3 py-2')
    .space-y-2
      label.block.text-sm.text-slate-600(for='address') Address
      textarea#address(rows='3' v-model='address' required placeholder='123 Main St' class='w-full border border-slate-300 rounded-md px-3 py-2')
    .grid(class='grid-cols-1 md:grid-cols-3 gap-4')
      .space-y-2
        label.block.text-sm.text-slate-600(for='city') City
        input#city(v-model='city' required class='w-full border border-slate-300 rounded-md px-3 py-2')
      .space-y-2
        label.block.text-sm.text-slate-600(for='zip') ZIP
        input#zip(v-model='zip' required class='w-full border border-slate-300 rounded-md px-3 py-2')
      .space-y-2
        label.block.text-sm.text-slate-600(for='country') Country
        input#country(v-model='country' required class='w-full border border-slate-300 rounded-md px-3 py-2')
    .bg-white.rounded-lg.shadow.divide-y
      .p-4.flex.items-center.justify-between(v-for='it in cart.items' :key='it.id')
        span {{ it.name }} x {{ it.qty }}
        span ${{ (it.price * it.qty).toFixed(2) }}
      .p-4.flex.items-center.justify-between
        span.font-medium Total
        span.font-semibold ${{ cart.subtotal.toFixed(2) }}
    button(type='submit' :disabled='placing || !cart.hasItems' class='bg-indigo-600 text-white font-medium rounded-md px-4 py-2')
      span(v-if='!placing') Place order
      span(v-else) Placing...
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Navbar from '../components/Navbar.vue';
import { useCartStore } from '../stores/cart';
import { placeOrder } from '../mock/api';

const cart = useCartStore();
const router = useRouter();

const name = ref('');
const email = ref('');
const address = ref('');
const city = ref('');
const zip = ref('');
const country = ref('');
const placing = ref(false);

async function onPlaceOrder() {
  placing.value = true;
  try {
    const payload = {
      customer: { name: name.value, email: email.value, address: address.value, city: city.value, zip: zip.value, country: country.value },
      items: cart.items.slice(),
      total: cart.subtotal,
    };
    const res = await placeOrder(payload);
    cart.clear();
    router.replace({ name: 'success', query: { id: res.orderId } });
  } finally {
    placing.value = false;
  }
}
</script>
