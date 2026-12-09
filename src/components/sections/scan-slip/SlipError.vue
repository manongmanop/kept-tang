
<script setup>
const props = defineProps({
  message: {
    type: String,
    default: 'ระบบไม่สามารถอ่านข้อความจากสลิปได้',
  },
})

const emit = defineEmits(['retry', 'change'])
</script>

<template>
  <div
    class="relative flex min-h-[620px] w-full
           flex-col overflow-hidden rounded-2xl
           bg-[#0D47A1] text-white"
  >
    <!-- Header -->
    <div class="flex h-12 items-center justify-center">
      <h2 class="text-base font-bold">
        สแกนสลิป
      </h2>
    </div>

    <!-- Background Illustration -->
    <div class="flex flex-1 items-center justify-center pb-44">
      <div
        class="flex h-40 w-40 items-center justify-center
               rounded-2xl border border-white/20
               bg-white/10"
      >
        <svg
          class="h-20 w-20 text-white/80"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.3"
        >
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="M8 8h8M8 12h8M8 16h4" />
        </svg>
      </div>
    </div>

    <!-- Error Bottom Sheet -->
    <section
      class="absolute inset-x-0 bottom-0 rounded-t-[28px]
             bg-white px-5 pb-6 pt-7 text-slate-800
             shadow-[0_-8px_30px_rgba(0,0,0,0.12)]"
    >
      <!-- Error Icon -->
      <div class="mb-4 flex justify-center">
        <div
          class="flex h-16 w-16 items-center justify-center
                 rounded-full bg-red-50"
        >
          <svg
            class="h-9 w-9 text-red-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v5m0 3h.01" />
          </svg>
        </div>
      </div>

      <!-- Error Message -->
      <div class="text-center">
        <h3 class="text-lg font-bold text-slate-800">
          ไม่สามารถอ่านข้อมูลจากสลิปได้
        </h3>

        <p class="mt-2 text-sm leading-6 text-slate-500">
          {{ message }}
        </p>
      </div>

      <!-- Possible Causes -->
      <div class="mt-5 rounded-xl bg-[#F5FAFF] p-4">
        <p class="mb-3 text-sm font-semibold text-[#0D47A1]">
          สาเหตุที่อาจเกิดขึ้น
        </p>

        <div class="space-y-2 text-sm text-slate-600">
          <div class="flex items-start gap-2">
            <span class="text-[#2196F3]">•</span>
            ภาพสลิปไม่ชัดเจนหรือเบลอ
          </div>

          <div class="flex items-start gap-2">
            <span class="text-[#2196F3]">•</span>
            ข้อมูลบนสลิปไม่ครบถ้วน
          </div>

          <div class="flex items-start gap-2">
            <span class="text-[#2196F3]">•</span>
            ระบบประมวลผลเกิดข้อผิดพลาด
          </div>
        </div>
      </div>

      <!-- Retry -->
      <button
        type="button"
        @click="emit('retry')"
        class="mt-5 w-full rounded-xl bg-[#2196F3]
               py-3.5 text-sm font-bold text-white
               transition hover:bg-[#1976D2]"
      >
        ลองสแกนอีกครั้ง
      </button>

      <!-- Change Image -->
      <button
        type="button"
        @click="emit('change')"
        class="mt-2 w-full rounded-xl border
               border-[#90CAF9] bg-white py-3.5
               text-sm font-semibold text-[#1976D2]
               transition hover:bg-[#F5FAFF]"
      >
        เปลี่ยนรูปภาพ
      </button>
    </section>
  </div>
</template>
