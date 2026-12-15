
<script setup>
defineProps({
  loading: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['cancel', 'save'])
</script>

<template>
  <div
    class="fixed inset-x-0 bottom-0 z-30
    border-t border-slate-100 bg-white p-4"
  >
    <div class="mx-auto flex max-w-5xl gap-3">
      <button
        type="button"
        @click="$emit('cancel')"
        :disabled="loading"
        class="flex-1 rounded-2xl border border-[#90CAF9]
        py-4 font-bold text-[#0D47A1]
        hover:bg-[#E3F2FD] disabled:opacity-50"
      >
        ยกเลิก
      </button>

      <button
        type="button"
        @click="$emit('save')"
        :disabled="loading"
        class="flex-[1.8] rounded-2xl bg-[#164BA5]
        py-4 font-bold text-white
        hover:bg-[#0D47A1] disabled:opacity-50"
      >
        {{ loading ? 'กำลังบันทึก...' : 'บันทึก' }}
      </button>
    </div>
  </div>
</template>
