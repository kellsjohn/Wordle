<template lang="pug">
section
  .max-w-2xl.mx-auto.px-4
    h2.text-3xl.font-bold.tracking-tight.mb-4 Contact
    p.mb-6(class="text-neutral-700 dark:text-neutral-300")
      | Have an opportunity or question? Send a quick note below.
    form.space-y-4(@submit.prevent="submit")
      .grid.gap-4(class="sm:grid-cols-2")
        div
          label.block.text-sm.font-medium.mb-1(for="name") Name
          input#name(type="text" v-model="form.name" required class="w-full px-3 py-2 rounded-lg border outline-none focus:ring-2" :class="'border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 focus:ring-brand-500/40'" )
        div
          label.block.text-sm.font-medium.mb-1(for="email") Email
          input#email(type="email" v-model="form.email" required class="w-full px-3 py-2 rounded-lg border outline-none focus:ring-2" :class="'border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 focus:ring-brand-500/40'" )
      div
        label.block.text-sm.font-medium.mb-1(for="message") Message
        textarea#message(rows="5" v-model="form.message" required class="w-full px-3 py-2 rounded-lg border outline-none focus:ring-2" :class="'border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 focus:ring-brand-500/40'" )
      div.flex.items-center.gap-3
        button(type="submit" class="inline-flex items-center justify-center px-5 py-3 rounded-xl text-white transition-shadow shadow-sm" :class="'bg-brand-600 hover:bg-brand-700 shadow-brand-600/30'")
          | Send
        span.text-sm(v-if="status" class="text-neutral-500 dark:text-neutral-400") {{ status }}
</template>

<script setup>
import { reactive, ref } from 'vue'

const form = reactive({ name: '', email: '', message: '' })
const status = ref('')

function submit() {
  // Simple demo submission
  status.value = 'Thanks! I will get back to you soon.'
  setTimeout(() => { status.value = '' }, 3000)
  form.name = ''
  form.email = ''
  form.message = ''
}
</script>
