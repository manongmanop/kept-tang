<script setup>
defineProps({
  modelValue: {
    type: String,
    required: true,
  },
})

defineEmits(['update:modelValue'])

const tabs = [
  { key: 'daily', label: 'วัน' },
  { key: 'weekly', label: 'สัปดาห์' },
  { key: 'monthly', label: 'เดือน' },
]
</script>

<template>
  <div class="bg-white rounded-[14px] p-1 grid grid-cols-3 shadow-sm">
    <button
      v-for="tab in tabs"
      :key="tab.key"
      type="button"
      class="h-10 rounded-[11px] text-[14px] font-semibold transition-colors cursor-pointer"
      :class="
        modelValue === tab.key
          ? 'bg-[#0D47A1] text-white'
          : 'text-[#0D47A1]'
      "
      @click="$emit('update:modelValue', tab.key)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>
