
<script setup>
defineProps({
  message: {
    type: String,
    default: 'ไม่ได้ยินเสียงของคุณ',
  },
})

defineEmits(['retry', 'manual'])
</script>

<template>
  <div class="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-6 py-10 text-center">

    <span class="rounded-full bg-red-50 px-5 py-2 text-sm font-bold text-red-600">
      เกิดข้อผิดพลาด
    </span>

    <h2 class="mt-8 text-3xl font-bold text-[#0D47A1]">
      {{ message }}
    </h2>

    <p class="mt-6 max-w-md text-base leading-8 text-slate-500">
      ตรวจสอบว่าอนุญาตให้ใช้ไมโครโฟนแล้ว
      และลองพูดใกล้ขึ้นในที่เงียบ
    </p>

    <div class="mt-10 w-full space-y-4">
      <button
        type="button"
        @click="$emit('retry')"
        class="w-full rounded-2xl bg-[#164DA5] py-5 text-lg font-bold text-white transition hover:bg-[#0D47A1]"
      >
        ลองอีกครั้ง
      </button>

      <button
        type="button"
        @click="$emit('manual')"
        class="w-full rounded-2xl border border-[#90CAF9] bg-white py-5 text-lg font-bold text-[#0D47A1] transition hover:bg-blue-50"
      >
        พิมพ์เองแทน
      </button>
    </div>

    <button
      type="button"
      class="mt-10 text-sm font-semibold text-[#0D47A1] underline"
      @click="$emit('retry')"
    >
      วิธีเปิดสิทธิ์ไมโครโฟน
    </button>
  </div>
</template>
