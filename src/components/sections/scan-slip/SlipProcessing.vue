
<script setup>
defineProps({
  progress: {
    type: Number,
    default: 0,
  },
})
</script>

<template>
  <div
    class="flex flex-col items-center justify-center
           rounded-3xl border border-[#DCEAF5]
           bg-white px-6 py-12 text-center"
  >
    <!-- Loading Animation -->
    <div class="relative mb-7 flex h-24 w-24 items-center justify-center">
      <div
        class="absolute inset-0 animate-spin rounded-full
               border-4 border-[#E3F2FD]
               border-t-[#2196F3]"
      />

      <div
        class="flex h-16 w-16 items-center justify-center
               rounded-full bg-[#E3F2FD]"
      >
        <svg
          class="h-8 w-8 text-[#2196F3]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M4 5V3h4M16 3h4v4M20 16v5h-5M8 21H4v-5" />
          <path d="M7 12h10M7 9h10M7 15h6" />
        </svg>
      </div>
    </div>

    <h2 class="text-xl font-bold text-[#0D47A1]">
      กำลังสแกนสลิป
    </h2>

    <p class="mt-2 text-sm text-slate-500">
      ระบบกำลังอ่านข้อความและตรวจสอบข้อมูลจากภาพ
    </p>

    <!-- Progress -->
    <div class="mt-8 w-full max-w-sm">
      <div class="mb-2 flex justify-between text-sm">
        <span class="font-medium text-slate-600">
          กำลังประมวลผล
        </span>
        <span class="font-bold text-[#2196F3]">
          {{ progress }}%
        </span>
      </div>

      <div class="h-2.5 overflow-hidden rounded-full bg-[#E3F2FD]">
        <div
          class="h-full rounded-full bg-[#2196F3] transition-all duration-300"
          :style="{ width: `${progress}%` }"
        />
      </div>
    </div>

    <p class="mt-5 text-xs text-slate-400">
      กรุณารอสักครู่ อย่าปิดหน้านี้
    </p>
  </div>
</template>
