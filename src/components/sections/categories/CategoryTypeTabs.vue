<script setup>
defineProps({
  modelValue: {
    type: String,
    required: true,
  },
})

defineEmits(['update:modelValue'])
</script>

<template>
  <div class="bg-white rounded-[12px] p-1 grid grid-cols-2">
    <button
      type="button"
      class="h-11 rounded-[12px] text-[14px] font-semibold transition-colors cursor-pointer"
      :class="
        modelValue === 'expense'
          ? 'bg-[#0D47A1] text-white'
          : 'bg-transparent text-[#0D47A1]'
      "
      @click="$emit('update:modelValue', 'expense')"
    >
      รายจ่าย
    </button>
    <button
      type="button"
      class="h-11 rounded-[12px] text-[14px] font-semibold transition-colors cursor-pointer"
      :class="
        modelValue === 'income'
          ? 'bg-[#0D47A1] text-white'
          : 'bg-transparent text-[#0D47A1]'
      "
      @click="$emit('update:modelValue', 'income')"
    >
      รายรับ
    </button>
  </div>
</template>
