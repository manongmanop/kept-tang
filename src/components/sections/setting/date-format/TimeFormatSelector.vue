<script setup>
defineProps({
  modelValue: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div class="space-y-3">
    <h2 class="font-bold text-[#0D47A1]">
      รูปแบบเวลา
    </h2>

    <div class="grid grid-cols-2 gap-2 rounded-2xl bg-[#E3F2FD] p-2">
      <button
        type="button"
        @click="emit('update:modelValue', '24')"
        class="rounded-2xl px-2 py-3 text-sm font-bold transition"
        :class="modelValue === '24'
          ? 'bg-[#0D47A1] text-white shadow'
          : 'text-[#0D47A1] hover:bg-white/70'"
      >
        24 ชั่วโมง · 12:14 น.
      </button>

      <button
        type="button"
        @click="emit('update:modelValue', '12')"
        class="rounded-2xl px-2 py-3 text-sm font-bold transition"
        :class="modelValue === '12'
          ? 'bg-[#0D47A1] text-white shadow'
          : 'text-[#0D47A1] hover:bg-white/70'"
      >
        12 ชั่วโมง · 12:14 PM
      </button>
    </div>
  </div>
</template>