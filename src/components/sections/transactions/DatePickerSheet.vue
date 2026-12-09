<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  modelValue: {
    type: String,
    default: '2026-12-03',
  },
  timeValue: {
    type: String,
    default: '12:14',
  },
  showTime: {
    type: Boolean,
    default: true,
  },
})

const emit = defineEmits(['close', 'confirm', 'update:modelValue'])

const thaiMonths = [
  'มกราคม',
  'กุมภาพันธ์',
  'มีนาคม',
  'เมษายน',
  'พฤษภาคม',
  'มิถุนายน',
  'กรกฎาคม',
  'สิงหาคม',
  'กันยายน',
  'ตุลาคม',
  'พฤศจิกายน',
  'ธันวาคม',
]

const thaiShortMonths = [
  'ม.ค.',
  'ก.พ.',
  'มี.ค.',
  'เม.ย.',
  'พ.ค.',
  'มิ.ย.',
  'ก.ค.',
  'ส.ค.',
  'ก.ย.',
  'ต.ค.',
  'พ.ย.',
  'ธ.ค.',
]

const weekDays = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส']

const currentYear = ref(2026)
const currentMonth = ref(11) // 0-indexed: 11 = December
const selectedDay = ref(3)
const selectedTime = ref('12:14')

watch(
  () => props.show,
  (isOpen) => {
    if (!isOpen) return
    const parts = (props.modelValue || '2026-12-03').split('-')
    if (parts.length === 3) {
      currentYear.value = Number(parts[0])
      currentMonth.value = Number(parts[1]) - 1
      selectedDay.value = Number(parts[2])
    }
    selectedTime.value = props.timeValue || '12:14'
  }
)

const monthYearLabel = computed(() => {
  const buddhistYear = currentYear.value + 543
  return `${thaiMonths[currentMonth.value]} ${buddhistYear}`
})

const calendarDays = computed(() => {
  const firstDayOfMonth = new Date(currentYear.value, currentMonth.value, 1).getDay()
  const daysInMonth = new Date(currentYear.value, currentMonth.value + 1, 0).getDate()

  const cells = []
  for (let i = 0; i < firstDayOfMonth; i++) {
    cells.push(null)
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(d)
  }
  return cells
})

const formattedSelectedDate = computed(() => {
  const buddhistYear = currentYear.value + 543
  return `${selectedDay.value} ${thaiShortMonths[currentMonth.value]} ${buddhistYear}`
})

function prevMonth() {
  if (currentMonth.value === 0) {
    currentMonth.value = 11
    currentYear.value -= 1
  } else {
    currentMonth.value -= 1
  }
}

function nextMonth() {
  if (currentMonth.value === 11) {
    currentMonth.value = 0
    currentYear.value += 1
  } else {
    currentMonth.value += 1
  }
}

function selectDay(day) {
  if (!day) return
  selectedDay.value = day
}

function setShortcut(type) {
  if (type === 'now') {
    const now = new Date()
    const hh = String(now.getHours()).padStart(2, '0')
    const mm = String(now.getMinutes()).padStart(2, '0')
    selectedTime.value = `${hh}:${mm}`
  } else if (type === 'morning') {
    selectedTime.value = '08:30'
  }
}

function handleConfirm() {
  const mm = String(currentMonth.value + 1).padStart(2, '0')
  const dd = String(selectedDay.value).padStart(2, '0')
  const isoDate = `${currentYear.value}-${mm}-${dd}`
  emit('update:modelValue', isoDate)
  emit('confirm', {
    date: isoDate,
    time: selectedTime.value,
    label: formattedSelectedDate.value,
  })
}
</script>

<template>
  <div
    v-if="show"
    class="fixed inset-0 z-[100] bg-black/40 flex items-end justify-center"
    @click.self="$emit('close')"
  >
    <div
      class="w-full max-w-[390px] bg-white rounded-t-[24px] px-5 pt-3 pb-7 flex flex-col gap-4 shadow-xl"
    >
      <!-- Drag Handle -->
      <div class="w-10 h-1 bg-[#90CAF9] rounded-full mx-auto" />

      <!-- Month Header -->
      <div class="flex items-center justify-between">
        <button
          type="button"
          class="w-10 h-10 rounded-[12px] border border-[#90CAF9] bg-white text-[#0D47A1] font-semibold flex items-center justify-center cursor-pointer"
          @click="prevMonth"
        >
          ‹
        </button>
        <h2 class="text-[16px] font-bold text-[#0D47A1]">
          {{ monthYearLabel }}
        </h2>
        <button
          type="button"
          class="w-10 h-10 rounded-[12px] border border-[#90CAF9] bg-white text-[#0D47A1] font-semibold flex items-center justify-center cursor-pointer"
          @click="nextMonth"
        >
          ›
        </button>
      </div>

      <!-- Weekday Headers -->
      <div class="grid grid-cols-7 text-center text-[12px] text-[#78909C] font-medium">
        <span v-for="day in weekDays" :key="day">{{ day }}</span>
      </div>

      <!-- Calendar Grid -->
      <div class="grid grid-cols-7 gap-y-2 text-center">
        <div
          v-for="(day, idx) in calendarDays"
          :key="idx"
          class="flex items-center justify-center"
        >
          <button
            v-if="day"
            type="button"
            class="w-9 h-9 rounded-full text-[14px] font-medium transition-colors cursor-pointer"
            :class="
              day === selectedDay
                ? 'bg-[#0D47A1] text-white font-bold'
                : day < selectedDay
                  ? 'text-[#0D47A1]'
                  : 'text-[#78909C]'
            "
            @click="selectDay(day)"
          >
            {{ day }}
          </button>
        </div>
      </div>

      <!-- Time & Shortcuts -->
      <div v-if="showTime" class="flex items-end gap-3 pt-1">
        <div class="flex-1 flex flex-col gap-1.5">
          <label class="text-[12px] font-bold text-[#0D47A1]">เวลา</label>
          <div
            class="h-11 px-3 rounded-[12px] border border-[#90CAF9] flex items-center text-[14px] text-[#0D47A1]"
          >
            <input
              v-model="selectedTime"
              type="time"
              class="w-full bg-transparent focus:outline-none text-[#0D47A1]"
            />
            <span class="text-[13px] text-[#0D47A1] ml-1">น.</span>
          </div>
        </div>

        <div class="flex flex-col gap-1.5">
          <label class="text-[12px] font-bold text-[#0D47A1]">ลัด</label>
          <div class="flex items-center gap-2">
            <button
              type="button"
              class="h-11 px-3.5 rounded-[12px] bg-[#E3F2FD] text-[#0D47A1] text-[13px] font-semibold cursor-pointer"
              @click="setShortcut('now')"
            >
              ตอนนี้
            </button>
            <button
              type="button"
              class="h-11 px-3.5 rounded-[12px] bg-[#E3F2FD] text-[#0D47A1] text-[13px] font-semibold cursor-pointer"
              @click="setShortcut('morning')"
            >
              เมื่อเช้า
            </button>
          </div>
        </div>
      </div>

      <!-- Footer Actions -->
      <div class="flex gap-3 pt-2">
        <button
          type="button"
          class="w-[110px] h-12 rounded-[12px] border border-[#90CAF9] bg-white text-[#0D47A1] text-[14px] font-semibold cursor-pointer"
          @click="$emit('close')"
        >
          ยกเลิก
        </button>
        <button
          type="button"
          class="flex-1 h-12 rounded-[12px] bg-[#0D47A1] text-white text-[14px] font-semibold cursor-pointer"
          @click="handleConfirm"
        >
          ตกลง · {{ formattedSelectedDate }}
        </button>
      </div>
    </div>
  </div>
</template>
