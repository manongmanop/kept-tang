<script setup>
const emit = defineEmits(['cancel', 'confirm'])
</script>

<template>
  <div class="flex gap-3 border-t border-slate-100 bg-white p-4">
    <button
      type="button"
      @click="emit('cancel')"
      class="flex-1 rounded-2xl border border-[#90CAF9] bg-white py-4 font-bold text-[#0D47A1] transition hover:bg-[#F5FAFF]"
    >
      ยกเลิก
    </button>

    <button
      type="button"
      @click="emit('confirm')"
      class="flex-[2] rounded-2xl bg-[#0D47A1] py-4 font-bold text-white transition hover:bg-[#1565C0]"
    >
      ใช้รูปแบบนี้
    </button>
  </div>
</template>