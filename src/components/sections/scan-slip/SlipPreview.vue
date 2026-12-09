
<script setup>
import { computed } from 'vue'

const props = defineProps({
  imageUrl: {
    type: String,
    required: true,
  },
  fileName: {
    type: String,
    default: '',
  },
  fileSize: {
    type: Number,
    default: 0,
  },
})

const emit = defineEmits(['change', 'remove', 'confirm'])

// แปลงขนาดไฟล์
const formattedFileSize = computed(() => {
  if (!props.fileSize) return 'ไม่ทราบขนาดไฟล์'

  return `${(props.fileSize / (1024 * 1024)).toFixed(2)} MB`
})
</script>

<template>
  <div
    class="relative flex min-h-[70vh] w-full flex-col
           overflow-hidden rounded-2xl bg-[#0D47A1]
           px-4 py-4 text-white sm:px-6"
  >
    <!-- Header -->
    <div class="relative flex h-10 items-center justify-center">
      <button
        type="button"
        aria-label="กลับไปเลือกภาพ"
        @click="emit('remove')"
        class="absolute left-0 flex h-9 w-9 items-center
               justify-center rounded-xl bg-white/15
               transition hover:bg-white/25"
      >
        <svg
          class="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>

      <h2 class="text-base font-bold">
        สแกนสลิป
      </h2>
    </div>

    <!-- Slip Preview -->
    <div class="flex flex-1 items-center justify-center py-6">
      <div
        class="flex w-full max-w-[280px] items-center
               justify-center overflow-hidden rounded-2xl
               bg-white p-3 shadow-xl"
      >
        <img
          :src="imageUrl"
          alt="ตัวอย่างภาพสลิป"
          class="max-h-[380px] w-auto max-w-full
                 rounded-lg object-contain"
        />
      </div>
    </div>

    <!-- File Information -->
    <div class="mb-4 text-center">
      <p class="truncate text-sm font-semibold text-white">
        {{ fileName || 'slip-image' }}
      </p>

      <p class="mt-1 text-xs text-blue-200">
        {{ formattedFileSize }} · พร้อมสำหรับการสแกน
      </p>
    </div>

    <!-- Action Buttons -->
    <div class="mt-auto space-y-2">
      <!-- Start Scan -->
      <button
        type="button"
        @click="emit('confirm')"
        :disabled="!imageUrl"
        class="w-full rounded-xl bg-white px-5 py-3.5
               text-sm font-bold text-[#0D47A1]
               shadow-md transition
               hover:bg-blue-50
               disabled:cursor-not-allowed disabled:opacity-50"
      >
        เริ่มสแกน
      </button>

      <!-- Change Image -->
      <button
        type="button"
        @click="emit('change')"
        class="w-full rounded-xl border border-white/40
               bg-white/10 px-5 py-3.5
               text-sm font-semibold text-white
               transition hover:bg-white/20"
      >
        เปลี่ยนรูปภาพ
      </button>
    </div>
  </div>
</template>
