<script setup>
defineProps({
  modelValue: {
    type: String,
    required: true,
  },
})

defineEmits(['update:modelValue'])

const tabs = [
  {
    key: 'expense',
    label: '- รายจ่าย',
    activeClass: 'bg-[#C62828] text-white border-[#C62828]',
  },
  {
    key: 'income',
    label: '+ รายรับ',
    activeClass: 'bg-[#2E7D32] text-white border-[#2E7D32]',
  },
  {
    key: 'transfer',
    label: '⇄ โอนย้าย',
    activeClass: 'bg-[#0D47A1] text-white border-[#0D47A1]',
  },
]
</script>

<template>
  <div class="grid grid-cols-3 gap-2">
    <button
      v-for="tab in tabs"
      :key="tab.key"
      type="button"
      class="h-11 rounded-[12px] border text-[14px] font-semibold transition-colors cursor-pointer"
      :class="
        modelValue === tab.key
          ? tab.activeClass
          : 'bg-white text-[#0D47A1] border-[#90CAF9]'
      "
      @click="$emit('update:modelValue', tab.key)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>
