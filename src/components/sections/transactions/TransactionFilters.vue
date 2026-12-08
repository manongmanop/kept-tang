
<script setup>
defineProps({
  modelValue: {
    type: String,
    default: 'all',
  },
  selectedMonth: {
    type: String,
    default: '2026-12',
  },
})

defineEmits([
  'update:modelValue',
  'update:selectedMonth',
])

const filters = [
  { key: 'all', label: 'ทั้งหมด' },
  { key: 'expense', label: 'รายจ่าย' },
  { key: 'income', label: 'รายรับ' },
]

const months = [
  { value: '2026-12', label: 'ธ.ค. 2569' },
  { value: '2026-11', label: 'พ.ย. 2569' },
  { value: '2026-10', label: 'ต.ค. 2569' },
  { value: '2026-09', label: 'ก.ย. 2569' },
]
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <button
      v-for="filter in filters"
      :key="filter.key"
      type="button"
      @click="$emit('update:modelValue', filter.key)"
      class="rounded-full px-5 py-3 text-sm font-bold
             transition"
      :class="
        modelValue === filter.key
          ? 'bg-primary text-white'
          : 'bg-white text-primary hover:bg-blue-50'
      "
    >
      {{ filter.label }}
    </button>

    <select
      :value="selectedMonth"
      @change="$emit('update:selectedMonth', $event.target.value)"
      aria-label="เลือกเดือน"
      class="min-w-32 cursor-pointer rounded-full
             border-0 bg-white px-4 py-3
             text-sm font-bold text-primary
             outline-none focus:ring-2 focus:ring-primary/20"
    >
      <option
        v-for="month in months"
        :key="month.value"
        :value="month.value"
      >
        {{ month.label }}
      </option>
    </select>
  </div>
</template>
