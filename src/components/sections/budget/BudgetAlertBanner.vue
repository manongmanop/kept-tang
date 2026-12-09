<script setup>
defineProps({
  prefix: {
    type: String,
    default: '',
  },
  message: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <div
    class="bg-[#FFF3DC] text-[#8D5B00] rounded-[14px] px-4 py-3 text-[13px] leading-relaxed"
  >
    <span v-if="prefix" class="font-bold">{{ prefix }} </span>
    <span>{{ message }}</span>
  </div>
</template>
