
<script setup>
defineProps({
  imageUrl: {
    type: String,
    required: true,
  },
  fileName: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['change', 'remove', 'confirm'])
</script>

<template>
  <div class="space-y-5">

    <!-- Preview Header -->
    <div class="flex items-center justify-between">
      <div>
        <h3 class="text-lg font-bold text-[#0D47A1]">
          ตรวจสอบรูปภาพสลิป
        </h3>
        <p class="mt-1 text-sm text-slate-500">
          ตรวจสอบความชัดเจนก่อนเริ่มสแกน
        </p>
      </div>

      <button
        type="button"
        @click="emit('remove')"
        class="rounded-lg px-3 py-2 text-sm
               font-medium text-red-500 hover:bg-red-50"
      >
        ลบภาพ
      </button>
    </div>

    <!-- Image Preview -->
    <div
      class="overflow-hidden rounded-2xl border
             border-[#DCEAF5] bg-slate-50"
    >
      <div class="flex min-h-[280px] items-center justify-center p-3">
        <img
          :src="imageUrl"
          alt="ตัวอย่างภาพสลิป"
          class="max-h-[420px] max-w-full rounded-lg object-contain"
        />
      </div>
    </div>

    <!-- File Information -->
    <div
      class="flex items-center gap-3 rounded-xl
             bg-[#F5FAFF] p-4"
    >
      <div
        class="flex h-11 w-11 shrink-0 items-center
               justify-center rounded-xl bg-[#E3F2FD]"
      >
        <svg
          class="h-6 w-6 text-[#2196F3]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <rect x="3" y="3" width="18" height="18" rx="3"/>
          <circle cx="8.5" cy="8.5" r="1.5"/>
          <path d="m21 15-5-5L5 21"/>
        </svg>
      </div>

      <div class="min-w-0 flex-1">
        <p class="truncate text-sm font-semibold text-slate-700">
          {{ fileName }}
        </p>
        <p class="text-xs text-slate-400">
          รูปภาพพร้อมสำหรับการตรวจสอบ
        </p>
      </div>
    </div>

    <!-- Change Image -->
    <button
      type="button"
      @click="emit('change')"
      class="w-full rounded-xl border border-[#90CAF9]
             bg-white py-3 text-sm font-semibold
             text-[#1976D2] transition hover:bg-[#F5FAFF]"
    >
      เปลี่ยนรูปภาพ
    </button>

    <!-- Confirm -->
    <button
      type="button"
      @click="emit('confirm')"
      class="w-full rounded-xl bg-[#2196F3] py-3.5
             text-sm font-bold text-white shadow-sm
             transition hover:bg-[#1976D2]"
    >
      ยืนยันและเริ่มสแกน
    </button>

  </div>
</template>
