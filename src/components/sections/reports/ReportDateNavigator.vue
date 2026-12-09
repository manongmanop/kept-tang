<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },
})

defineEmits(['prev', 'next'])
</script>

<template>
  <div class="flex items-center justify-between">
    <button
      type="button"
      class="w-10 h-10 rounded-[12px] border border-[#90CAF9] bg-white text-[#0D47A1] font-semibold flex items-center justify-center cursor-pointer"
      @click="$emit('prev')"
    >
      ‹
    </button>
    <span class="text-[15px] font-bold text-[#0D47A1]">{{ label }}</span>
    <button
      type="button"
      class="w-10 h-10 rounded-[12px] border border-[#90CAF9] bg-white text-[#0D47A1] font-semibold flex items-center justify-center cursor-pointer"
      @click="$emit('next')"
    >
      ›
    </button>
  </div>
</template>
