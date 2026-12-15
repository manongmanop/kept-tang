
<script setup>
defineProps({
  loading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['cancel', 'submit'])
</script>

<template>
  <div
    class="fixed inset-x-0 bottom-0 z-20 border-t border-slate-100 bg-white p-4"
  >
    <div class="mx-auto flex max-w-3xl gap-3">
      <button
        type="button"
        :disabled="loading"
        @click="emit('cancel')"
        class="flex-1 rounded-2xl border border-[#90CAF9] bg-white py-4 font-bold text-[#0D47A1] disabled:opacity-50"
      >
        ยกเลิก
      </button>

      <button
        type="button"
        :disabled="loading"
        @click="emit('submit')"
        class="flex-[1.8] rounded-2xl bg-[#0D47A1] py-4 font-bold text-white transition hover:bg-[#1565C0] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {{ loading ? 'กำลังดำเนินการ...' : 'อัปเดตรหัสผ่าน' }}
      </button>
    </div>
  </div>
</template>
