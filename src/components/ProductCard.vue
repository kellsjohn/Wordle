<template lang="pug">
article(class='group border border-slate-200 rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition')
  header.flex.items-start.justify-between.mb-2
    h3.text-slate-800.font-semibold.leading-tight {{ product.name }}
    span.text-indigo-700.font-medium ${{ product.price.toFixed(2) }}
  p.text-slate-600.text-sm.mb-3 {{ product.shortDescription }}
  .flex.items-center.justify-between
    .text-amber-500.text-sm ★ {{ product.rating }} / 5
    .flex.items-center.gap-2
      QuantityInput(:model-value='qty' @update:model-value='(v)=> qty = v')
      button.bg-indigo-600.text-white.text-sm.font-medium.rounded-md.px-3.py-2(@click='addToCart') Add to cart
</template>

<script setup>
import { ref } from 'vue';
import { useCartStore } from '../stores/cart';
import QuantityInput from './QuantityInput.vue';

const props = defineProps({ product: { type: Object, required: true } });
const emit = defineEmits(['added']);
const qty = ref(1);
const cart = useCartStore();

function addToCart() {
  cart.add(props.product, qty.value);
  emit('added', { id: props.product.id, qty: qty.value });
  qty.value = 1;
}
</script>
