
<script setup>
import { computed } from 'vue'

const props = defineProps({
  progress: {
    type: Number,
    default: 0,
  },
  imageUrl: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['cancel'])

// จำกัด Progress ให้อยู่ระหว่าง 0–100
const safeProgress = computed(() => {
  return Math.min(100, Math.max(0, props.progress))
})

// ขั้นตอนการประมวลผลจำลอง
const processingSteps = [
  {
    label: 'ตรวจสอบคุณภาพของรูปภาพ',
    description: 'ตรวจสอบความชัดเจนของสลิป',
  },
  {
    label: 'กำลังอ่านข้อความจากสลิป',
    description: 'อ่านจำนวนเงินและรายละเอียดธุรกรรม',
  },
  {
    label: 'ตรวจสอบข้อมูลธุรกรรม',
    description: 'ตรวจสอบวันที่ เวลา และจำนวนเงิน',
  },
  {
    label: 'เตรียมข้อมูลสำหรับบันทึก',
    description: 'จัดเตรียมข้อมูลเพื่อให้คุณตรวจสอบ',
  },
]

// หาขั้นตอนที่กำลังทำงาน
const activeStepIndex = computed(() => {
  if (safeProgress.value >= 100) return processingSteps.length

  return Math.min(
    Math.floor(safeProgress.value / 25),
    processingSteps.length - 1,
  )
})

function getStepStatus(index) {
  if (index < activeStepIndex.value) return 'completed'
  if (index === activeStepIndex.value) return 'active'

  return 'pending'
}
</script>

<template>
  <div
    class="relative isolate flex min-h-[620px] w-full
           flex-col overflow-hidden rounded-2xl
           bg-[#0D47A1] text-white"
  >
    <!-- Background Header -->
    <div class="relative z-10 flex h-12 items-center justify-center px-4">
      <h2 class="text-base font-bold">
        สแกนสลิป
      </h2>
    </div>

    <!-- Slip Image Background -->
    <div
      class="flex flex-1 items-start justify-center
             overflow-hidden px-6 pb-44 pt-8"
    >
      <div
        class="w-full max-w-[260px] overflow-hidden
               rounded-2xl bg-white/40 p-3 shadow-lg
               transition-opacity"
        :class="safeProgress < 100 ? 'opacity-60' : 'opacity-80'"
      >
        <img
          v-if="imageUrl"
          :src="imageUrl"
          alt="ภาพสลิปที่กำลังประมวลผล"
          class="max-h-[300px] w-full rounded-lg
                 object-contain"
        />

        <div
          v-else
          class="flex h-56 items-center justify-center
                 rounded-lg bg-white/70 text-[#0D47A1]"
        >
          <svg
            class="h-16 w-16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.3"
          >
            <rect x="5" y="3" width="14" height="18" rx="2" />
            <path d="M8 8h8M8 12h8M8 16h5" />
          </svg>
        </div>
      </div>
    </div>

    <!-- Processing Bottom Sheet -->
    <section
      class="absolute inset-x-0 bottom-0 z-20
             rounded-t-[28px] bg-white px-5 pb-6 pt-6
             text-slate-800 shadow-[0_-8px_30px_rgba(0,0,0,0.12)]"
    >
      <!-- Sheet Header -->
      <div class="mb-5">
        <div class="flex items-center justify-between gap-3">
          <h3 class="text-base font-bold text-[#0D47A1]">
            กำลังอ่านสลิป...
          </h3>

          <span
            class="shrink-0 rounded-full bg-[#E3F2FD]
                   px-3 py-1 text-xs font-semibold
                   text-[#1565C0]"
          >
            ขั้นตอน {{ Math.min(activeStepIndex + 1, 4) }} จาก 4
          </span>
        </div>

        <p class="mt-1 text-xs text-slate-500">
          กรุณารอสักครู่ ระบบกำลังตรวจสอบข้อมูลจากภาพสลิป
        </p>
      </div>

      <!-- Progress -->
      <div class="mb-5">
        <div class="mb-2 flex items-center justify-between">
          <span class="text-xs font-medium text-slate-600">
            ความคืบหน้า
          </span>

          <span class="text-sm font-bold text-[#1565C0]">
            {{ Math.round(safeProgress) }}%
          </span>
        </div>

        <div
          class="h-2.5 overflow-hidden rounded-full bg-[#E3F2FD]"
          role="progressbar"
          :aria-valuenow="safeProgress"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-label="ความคืบหน้าการประมวลผล"
        >
          <div
            class="h-full rounded-full bg-[#2196F3]
                   transition-all duration-300 ease-out"
            :style="{ width: `${safeProgress}%` }"
          />
        </div>
      </div>

      <!-- Processing Steps -->
      <div class="space-y-4">
        <div
          v-for="(step, index) in processingSteps"
          :key="index"
          class="flex items-start gap-3"
        >
          <!-- Status Icon -->
          <div
            class="mt-0.5 flex h-6 w-6 shrink-0
                   items-center justify-center rounded-full"
            :class="{
              'bg-green-100 text-green-600':
                getStepStatus(index) === 'completed',
              'bg-blue-100 text-[#2196F3]':
                getStepStatus(index) === 'active',
              'bg-slate-100 text-slate-400':
                getStepStatus(index) === 'pending',
            }"
          >
            <!-- Completed -->
            <svg
              v-if="getStepStatus(index) === 'completed'"
              class="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
            >
              <path d="m5 12 4 4L19 6" />
            </svg>

            <!-- Active -->
            <svg
              v-else-if="getStepStatus(index) === 'active'"
              class="h-4 w-4 animate-spin"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke="currentColor"
                stroke-width="3"
                opacity=".25"
              />
              <path
                d="M21 12a9 9 0 0 0-9-9"
                stroke="currentColor"
                stroke-width="3"
                stroke-linecap="round"
              />
            </svg>

            <!-- Pending -->
            <span
              v-else
              class="h-2 w-2 rounded-full bg-current"
            />
          </div>

          <!-- Step Text -->
          <div class="min-w-0 flex-1">
            <p
              class="text-sm font-medium"
              :class="
                getStepStatus(index) === 'pending'
                  ? 'text-slate-400'
                  : 'text-slate-700'
              "
            >
              {{ step.label }}
            </p>

            <p class="mt-0.5 text-xs text-slate-400">
              {{ step.description }}
            </p>
          </div>

          <!-- Status Label -->
          <span
            v-if="getStepStatus(index) === 'completed'"
            class="text-xs font-medium text-green-600"
          >
            สำเร็จ
          </span>

          <span
            v-else-if="getStepStatus(index) === 'active'"
            class="text-xs font-medium text-[#2196F3]"
          >
            กำลังทำ
          </span>
        </div>
      </div>

      <!-- Cancel Button -->
      <button
        type="button"
        @click="emit('cancel')"
        class="mt-6 w-full rounded-xl border
               border-[#DCEAF5] bg-white py-3
               text-sm font-semibold text-slate-600
               transition hover:bg-slate-50"
      >
        ยกเลิก
      </button>
    </section>
  </div>
</template>
