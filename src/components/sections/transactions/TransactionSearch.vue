
<script setup>
defineProps({
  modelValue: {
    type: String,
    default: '',
  },
})

defineEmits(['update:modelValue'])
</script>

<template>
  <div>
    <input
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      type="search"
      placeholder="ค้นหารายการ"
      aria-label="ค้นหารายการ"
      class="w-full rounded-2xl border border-border
             bg-white px-5 py-4 text-base text-slate-700
             outline-none transition
             placeholder:text-slate-400
             focus:border-primary focus:ring-2
             focus:ring-primary/10"
    />
  </div>
</template>
