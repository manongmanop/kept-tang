<script setup>
defineProps({
  periods: {
    type: Array,
    required: true,
  },
  modelValue: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div
    role="tablist"
    aria-label="เลือกช่วงเวลา"
    class="flex flex-wrap items-center gap-2"
  >
    <button
      v-for="period in periods"
      :key="period.key"
      type="button"
      role="tab"
      :aria-selected="modelValue === period.key"
      @click="emit('update:modelValue', period.key)"
      class="inline-flex items-center gap-1 rounded-full px-4 py-2
             text-xs transition sm:text-sm"
      :class="
        modelValue === period.key
          ? 'bg-primary font-bold text-white shadow-xs'
          : 'border border-border/50 bg-white font-medium text-primary hover:border-secondary'
      "
    >
      <span>{{ period.label }}</span>
      <span v-if="period.hasDropdown" aria-hidden="true" class="text-[10px]">▾</span>
    </button>
  </div>
</template>
