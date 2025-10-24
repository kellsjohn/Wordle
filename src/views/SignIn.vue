<template lang="pug">
section.min-h-screen.flex.items-center.justify-center.bg-slate-50
  .w-full.max-w-md.bg-white.p-8.rounded-xl.shadow
    h1.text-2xl.font-bold.text-slate-800.mb-6 Sign in to Voltz
    form.space-y-4(@submit.prevent='onSubmit')
      .space-y-2
        label.block.text-sm.text-slate-600(for='email') Email
        input#email(type='email' v-model='email' required placeholder='you@example.com' class='w-full border border-slate-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500')
      .space-y-2
        label.block.text-sm.text-slate-600(for='password') Password
        input#password(type='password' v-model='password' required placeholder='••••••••' class='w-full border border-slate-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500')
      button(:disabled='auth.loading' type='submit' class='w-full bg-indigo-600 text-white font-medium rounded-md py-2')
        span(v-if='!auth.loading') Sign in
        span(v-else) Signing in...
      p.text-sm.text-red-600(v-if='auth.error') {{ auth.error }}
</template>

<script setup>
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();

const email = ref('');
const password = ref('');

async function onSubmit() {
  const ok = await auth.signIn(email.value, password.value);
  if (ok) {
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/products';
    router.replace(redirect);
  }
}
</script>
