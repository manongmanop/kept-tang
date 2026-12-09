<script setup>
defineProps({
  mode: {
    type: String,
    default: 'quick',
  },
  showModeToggle: {
    type: Boolean,
    default: true,
  },
})

defineEmits(['back', 'update:mode'])
</script>

<template>
  <header class="flex items-center gap-2 px-3 pt-4 pb-2 h-[68px]">
    <button
      type="button"
      aria-label="ย้อนกลับ"
      class="w-11 h-11 bg-white border border-[#90CAF9] rounded-[12px] flex items-center justify-center text-[20px] font-semibold text-[#0D47A1] cursor-pointer active:scale-95 transition-transform"
      @click="$emit('back')"
    >
      ‹
    </button>

    <h1 class="flex-1 text-[20px] font-bold text-[#0D47A1] leading-tight">
      เพิ่มรายการ
    </h1>

    <div
      v-if="showModeToggle"
      class="bg-white rounded-[12px] p-1 flex items-center gap-1"
    >
      <button
        type="button"
        class="px-3 py-1.5 rounded-[10px] text-[13px] font-semibold transition-colors cursor-pointer"
        :class="
          mode === 'quick'
            ? 'bg-[#0D47A1] text-white'
            : 'text-[#0D47A1]'
        "
        @click="$emit('update:mode', 'quick')"
      >
        เร็ว
      </button>
      <button
        type="button"
        class="px-3 py-1.5 rounded-[10px] text-[13px] font-semibold transition-colors cursor-pointer"
        :class="
          mode === 'detail'
            ? 'bg-[#0D47A1] text-white'
            : 'text-[#0D47A1]'
        "
        @click="$emit('update:mode', 'detail')"
      >
        ละเอียด
      </button>
    </div>
  </header>
</template>
