<template lang="pug">
.div.flex.items-center
  button(@click='dec' class='w-8 h-8 flex items-center justify-center border border-slate-300 rounded-l hover:bg-slate-50') -
  input(type='number' min='1' :value='modelValue' @input='onInput' class='w-12 h-8 text-center border-t border-b border-slate-300 focus:outline-none')
  button(@click='inc' class='w-8 h-8 flex items-center justify-center border border-slate-300 rounded-r hover:bg-slate-50') +
</template>

<script setup>
const props = defineProps({ modelValue: { type: Number, default: 1 } });
const emit = defineEmits(['update:modelValue']);

function inc() { emit('update:modelValue', props.modelValue + 1); }
function dec() { emit('update:modelValue', Math.max(1, props.modelValue - 1)); }
function onInput(e) {
  const val = parseInt(e.target.value || '1', 10);
  emit('update:modelValue', Number.isFinite(val) && val > 0 ? val : 1);
}
</script>
