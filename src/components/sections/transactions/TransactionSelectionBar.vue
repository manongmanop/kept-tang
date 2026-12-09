<script setup>
defineProps({
  selectedCount: {
    type: Number,
    required: true,
  },
  allSelected: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['close', 'toggle-all'])
</script>

<template>
  <div
    class="bg-[#0D47A1] text-white px-4 py-3 flex items-center justify-between rounded-b-[16px] shadow-md"
  >
    <div class="flex items-center gap-3">
      <button
        type="button"
        aria-label="ยกเลิกการเลือก"
        class="w-10 h-10 rounded-[12px] bg-white/15 flex items-center justify-center text-[18px] font-bold cursor-pointer"
        @click="$emit('close')"
      >
        ✕
      </button>
      <span class="text-[18px] font-bold">
        เลือก {{ selectedCount }} รายการ
      </span>
    </div>

    <button
      type="button"
      class="px-3.5 py-2 rounded-[12px] bg-white/15 text-[13px] font-semibold cursor-pointer"
      @click="$emit('toggle-all')"
    >
      {{ allSelected ? 'ยกเลิกทั้งหมด' : 'เลือกทั้งหมด' }}
    </button>
  </div>
</template>
