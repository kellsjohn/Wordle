<template lang="pug">
section(class='min-h-[60vh] flex items-center justify-center bg-slate-50')
  .bg-white.p-8.rounded-xl.shadow.text-center.space-y-4
    h2.text-2xl.font-bold.text-slate-800 Order placed!
    p.text-slate-600 Your order ID is
    p.font-mono.text-indigo-700.text-lg {{ $route.query.id }}
    router-link(to='/products' class='text-white bg-indigo-600 rounded-md px-4 py-2') Continue shopping
</template>

<script setup>
</script>
