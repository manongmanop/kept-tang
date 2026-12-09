
<script setup>
import { ref, computed, watch } from 'vue'
import DatePickerSheet from './DatePickerSheet.vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  transactions: {
    type: Array,
    default: () => [],
  },
  filters: {
    type: Object,
    default: () => ({}),
  },
})

const emit = defineEmits([
  'update:modelValue',
  'apply',
])

// Filter Options
const datePresets = [
  { key: 'today', label: 'วันนี้' },
  { key: 'week', label: 'สัปดาห์นี้' },
  { key: 'month', label: 'เดือนนี้' },
  { key: 'last-month', label: 'เดือนก่อน' },
  { key: 'custom', label: 'กำหนดเอง' },
]

const types = [
  { key: 'all', label: 'ทั้งหมด' },
  { key: 'expense', label: 'รายจ่าย' },
  { key: 'income', label: 'รายรับ' },
  { key: 'transfer', label: 'โอนย้าย' },
]

const categories = [
  'อาหาร',
  'เดินทาง',
  'ช้อปปิ้ง',
  'บิล',
  'อื่น ๆ',
]

const paymentMethods = [
  'เงินสด',
  'โอนเงิน',
  'บัตรเครดิต',
  'E-Wallet',
]

// Default Date
function getToday() {
  return '2026-12-03'
}

function getMonthStart() {
  return '2026-12-01'
}

// Draft Filter State
const datePreset = ref('month')
const startDate = ref(getMonthStart())
const endDate = ref(getToday())
const selectedType = ref('expense')
const selectedCategories = ref(['อาหาร', 'เดินทาง'])
const selectedMethods = ref(['E-Wallet'])

// DatePicker Sheet State
const showDatePicker = ref(false)
const datePickerTarget = ref('start')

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

function formatThaiShortDate(isoDate) {
  if (!isoDate) return ''
  const [y, m, d] = isoDate.split('-')
  if (!y || !m || !d) return isoDate
  return `${Number(d)} ${thaiShortMonths[Number(m) - 1]} ${Number(y) + 543}`
}

function openDatePicker(target) {
  datePickerTarget.value = target
  showDatePicker.value = true
}

function handleDatePickerConfirm({ date }) {
  if (datePickerTarget.value === 'start') {
    startDate.value = date
  } else {
    endDate.value = date
  }
  datePreset.value = 'custom'
  showDatePicker.value = false
}

// Keep draft in sync when opening the sheet
watch(
  () => props.modelValue,
  (isOpen) => {
    if (isOpen) {
      datePreset.value = props.filters.datePreset ?? 'month'
      startDate.value = props.filters.startDate ?? getMonthStart()
      endDate.value = props.filters.endDate ?? getToday()
      selectedType.value = props.filters.type ?? 'all'
      selectedCategories.value = [...(props.filters.categories ?? [])]
      selectedMethods.value = [...(props.filters.methods ?? [])]
    }
  }
)

// Date Preset
function selectDatePreset(key) {
  datePreset.value = key

  const today = new Date()
  const formatDate = (date) => {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  if (key === 'today') {
    startDate.value = formatDate(today)
    endDate.value = formatDate(today)
  } else if (key === 'week') {
    const firstDay = new Date(today)
    firstDay.setDate(today.getDate() - today.getDay())
    startDate.value = formatDate(firstDay)
    endDate.value = formatDate(today)
  } else if (key === 'month') {
    startDate.value = formatDate(
      new Date(today.getFullYear(), today.getMonth(), 1)
    )
    endDate.value = formatDate(today)
  } else if (key === 'last-month') {
    startDate.value = formatDate(
      new Date(today.getFullYear(), today.getMonth() - 1, 1)
    )
    endDate.value = formatDate(
      new Date(today.getFullYear(), today.getMonth(), 0)
    )
  }
}

// Multi-select
function toggleItem(list, item) {
  const index = list.indexOf(item)

  if (index === -1) {
    list.push(item)
  } else {
    list.splice(index, 1)
  }
}

function resetFilters() {
  datePreset.value = 'month'
  startDate.value = getMonthStart()
  endDate.value = getToday()
  selectedType.value = 'all'
  selectedCategories.value = []
  selectedMethods.value = []
}

function closeSheet() {
  emit('update:modelValue', false)
}

// Preview Count
const resultCount = computed(() => {
  return props.transactions.filter((transaction) => {
    const matchesType =
      selectedType.value === 'all' ||
      transaction.type === selectedType.value

    const matchesCategory =
      selectedCategories.value.length === 0 ||
      selectedCategories.value.includes(transaction.category)

    const matchesMethod =
      selectedMethods.value.length === 0 ||
      selectedMethods.value.includes(transaction.method)

    const transactionDate = transaction.date

    const matchesDate = !transactionDate ||
      (
        transactionDate >= startDate.value &&
        transactionDate <= endDate.value
      )

    return (
      matchesType &&
      matchesCategory &&
      matchesMethod &&
      matchesDate
    )
  }).length
})

function applyFilters() {
  emit('apply', {
    datePreset: datePreset.value,
    startDate: startDate.value,
    endDate: endDate.value,
    type: selectedType.value,
    categories: [...selectedCategories.value],
    methods: [...selectedMethods.value],
  })

  closeSheet()
}
</script>

<template>
  <Teleport to="body">
    <Transition name="sheet">
      <div
        v-if="modelValue"
        class="fixed inset-0 z-[100] flex items-end justify-center"
        @keydown.esc="closeSheet"
      >
        <!-- Overlay -->
        <button
          type="button"
          aria-label="ปิดตัวกรอง"
          class="absolute inset-0 bg-primary/40 backdrop-blur-[2px]"
          @click="closeSheet"
        />

        <!-- Bottom Sheet -->
        <section
          role="dialog"
          aria-modal="true"
          aria-labelledby="filter-title"
          class="relative z-10 max-h-[92dvh] w-full
                 overflow-y-auto rounded-t-[2rem] bg-white
                 px-5 pb-8 pt-3 shadow-2xl
                 sm:max-w-xl sm:px-8"
        >
          <!-- Handle -->
          <div class="mx-auto mb-6 h-1.5 w-16 rounded-full bg-border" />

          <!-- Header -->
          <div class="mb-7 flex items-center justify-between">
            <h2
              id="filter-title"
              class="text-xl font-bold text-primary sm:text-2xl"
            >
              กรองรายการ
            </h2>

            <button
              type="button"
              @click="resetFilters"
              class="rounded-xl border border-border px-4 py-3
                     text-sm font-bold text-primary
                     transition hover:bg-surface"
            >
              รีเซ็ต
            </button>
          </div>

          <div class="space-y-7">
            <!-- Date Preset -->
            <section>
              <h3 class="mb-4 font-bold text-primary">
                ช่วงวันที่
              </h3>

              <div class="flex flex-wrap gap-2">
                <button
                  v-for="preset in datePresets"
                  :key="preset.key"
                  type="button"
                  @click="selectDatePreset(preset.key)"
                  class="rounded-full px-4 py-3 text-sm font-bold
                         transition"
                  :class="
                    datePreset === preset.key
                      ? 'bg-primary text-white'
                      : 'bg-surface text-primary hover:bg-border/60'
                  "
                >
                  {{ preset.label }}
                </button>
              </div>
            </section>

            <!-- Custom Date -->
            <section>
              <div class="grid grid-cols-2 gap-3">
                <div class="min-w-0">
                  <span class="mb-3 block font-bold text-primary">
                    ตั้งแต่
                  </span>

                  <button
                    type="button"
                    @click="openDatePicker('start')"
                    class="w-full min-w-0 rounded-2xl border
                           border-border bg-white px-3 py-4
                           text-left text-sm text-primary outline-none
                           focus:border-primary cursor-pointer"
                  >
                    {{ formatThaiShortDate(startDate) }}
                  </button>
                </div>

                <div class="min-w-0">
                  <span class="mb-3 block font-bold text-primary">
                    ถึง
                  </span>

                  <button
                    type="button"
                    @click="openDatePicker('end')"
                    class="w-full min-w-0 rounded-2xl border
                           border-border bg-white px-3 py-4
                           text-left text-sm text-primary outline-none
                           focus:border-primary cursor-pointer"
                  >
                    {{ formatThaiShortDate(endDate) }}
                  </button>
                </div>
              </div>

              <p
                v-if="startDate && endDate && startDate > endDate"
                class="mt-2 text-xs text-red-600"
              >
                วันที่เริ่มต้นต้องไม่อยู่หลังวันที่สิ้นสุด
              </p>
            </section>

            <!-- Transaction Type -->
            <section>
              <h3 class="mb-4 font-bold text-primary">
                ประเภท
              </h3>

              <div class="flex flex-wrap gap-2">
                <button
                  v-for="type in types"
                  :key="type.key"
                  type="button"
                  @click="selectedType = type.key"
                  class="rounded-full px-5 py-3 text-sm font-bold
                         transition"
                  :class="
                    selectedType === type.key
                      ? 'bg-primary text-white'
                      : 'bg-surface text-primary hover:bg-border/60'
                  "
                >
                  {{ type.label }}
                </button>
              </div>
            </section>

            <!-- Categories -->
            <section>
              <h3 class="mb-4 font-bold text-primary">
                หมวดหมู่
              </h3>

              <div class="flex flex-wrap gap-2">
                <button
                  v-for="category in categories"
                  :key="category"
                  type="button"
                  @click="toggleItem(selectedCategories, category)"
                  class="rounded-full px-4 py-3 text-sm font-bold
                         transition"
                  :class="
                    selectedCategories.includes(category)
                      ? 'bg-primary text-white'
                      : 'bg-surface text-primary hover:bg-border/60'
                  "
                >
                  {{ category }}
                </button>
              </div>
            </section>

            <!-- Payment Methods -->
            <section>
              <h3 class="mb-4 font-bold text-primary">
                วิธีชำระเงิน
              </h3>

              <div class="flex flex-wrap gap-2">
                <button
                  v-for="method in paymentMethods"
                  :key="method"
                  type="button"
                  @click="toggleItem(selectedMethods, method)"
                  class="rounded-full px-4 py-3 text-sm font-bold
                         transition"
                  :class="
                    selectedMethods.includes(method)
                      ? 'bg-primary text-white'
                      : 'bg-surface text-primary hover:bg-border/60'
                  "
                >
                  {{ method }}
                </button>
              </div>
            </section>
          </div>

          <!-- Apply Button -->
          <button
            type="button"
            :disabled="startDate > endDate"
            @click="applyFilters"
            class="mt-7 w-full rounded-2xl bg-primary
                   px-5 py-5 text-base font-bold text-white
                   shadow-sm transition hover:bg-blue-800
                   disabled:cursor-not-allowed disabled:opacity-50"
          >
            แสดง {{ resultCount }} รายการ
          </button>
        </section>
      </div>
    </Transition>

    <DatePickerSheet
      :show="showDatePicker"
      :model-value="datePickerTarget === 'start' ? startDate : endDate"
      :show-time="false"
      @close="showDatePicker = false"
      @confirm="handleDatePickerConfirm"
    />
  </Teleport>
</template>

<style scoped>
.sheet-enter-active,
.sheet-leave-active {
  transition: opacity 0.25s ease;
}

.sheet-enter-active section,
.sheet-leave-active section {
  transition: transform 0.3s ease;
}

.sheet-enter-from,
.sheet-leave-to {
  opacity: 0;
}

.sheet-enter-from section,
.sheet-leave-to section {
  transform: translateY(100%);
}
</style>
