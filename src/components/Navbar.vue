<template lang="pug">
nav(class='bg-white/80 backdrop-blur border-b border-slate-200 sticky top-0 z-40')
  .max-w-6xl.mx-auto.px-4
    .flex.items-center.justify-between.h-16
      // Left: Brand
      router-link(to='/products' class='flex items-center gap-2')
        span.inline-block.rounded(class='bg-indigo-600 text-white font-bold px-2 py-1') VOLTZ
        span.text-slate-700.font-semibold(class='hidden sm:inline') Smart Power & Water
      // Center: Nav links
      .hidden(class='md:flex gap-6')
        router-link(to='/products' class='text-slate-600 hover:text-indigo-600 transition') Products
        router-link(to='/cart' class='text-slate-600 hover:text-indigo-600 transition') Cart
      // Right: Auth + Cart
      .flex.items-center.gap-4
        router-link(to='/cart' class='relative flex items-center gap-2')
          svg.w-6.h-6.fill-none.stroke-slate-700(viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg')
            path(stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-2-8M7 13l-2 9h14l1-7M10 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z')
          span.text-sm.text-slate-600(v-if='cart.count') {{ cart.count }}
        button(v-if='!auth.isAuthenticated' @click='goSignIn' class='text-slate-600 hover:text-indigo-600') Sign in
        .flex.items-center.gap-2(v-else)
          span.text-slate-700.text-sm Hi, {{ auth.userName }}
          button(@click='signOut' class='text-red-600 hover:text-red-700') Sign out
</template>

<script setup>
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { useCartStore } from '../stores/cart';

const router = useRouter();
const auth = useAuthStore();
const cart = useCartStore();

function goSignIn() {
  router.push('/signin');
}
function signOut() {
  auth.signOut();
  router.push('/signin');
}
</script>

<style scoped>
nav { backdrop-filter: saturate(180%) blur(8px); }
</style>
