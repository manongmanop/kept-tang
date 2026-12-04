<script setup>
import { computed } from 'vue'
import { formatBaht } from '../../../utils/formatCurrency.js'

const props = defineProps({
  periodCaption: {
    type: String,
    default: '6 เดือน',
  },
  items: {
    type: Array,
    required: true,
  },
})

const maxValue = computed(() => {
  const values = props.items.flatMap(item => [item.income, item.expense])
  const peak = Math.max(...values, 0)
  return peak > 0 ? peak : 1
})

function barHeightPercent(value) {
  const ratio = (Math.max(value, 0) / maxValue.value) * 100
  return `${Math.max(ratio, 8)}%`
}
</script>

<template>
  <section
    aria-label="กราฟรายรับและรายจ่าย"
    class="rounded-2xl border border-border/50 bg-white p-5 shadow-xs"
  >
    <div class="flex items-center justify-between gap-2">
      <h2 class="text-sm font-bold text-primary">
        รายรับ vs รายจ่าย
      </h2>
      <span class="text-xs text-slate-500">
        {{ periodCaption }}
      </span>
    </div>

    <!-- Bar Chart -->
    <div class="mt-5 grid grid-cols-6 items-end gap-2 border-b border-slate-100 pb-2 sm:gap-3">
      <div
        v-for="item in items"
        :key="item.label"
        class="flex flex-col items-center"
      >
        <div class="flex h-32 w-full items-end justify-center gap-1 sm:gap-1.5">
          <div
            class="w-3.5 rounded-t-md bg-secondary transition-all duration-500 sm:w-4"
            :style="{ height: barHeightPercent(item.income) }"
            :title="`${item.label} รายรับ ${formatBaht(item.income)}`"
          />
          <div
            class="w-3.5 rounded-t-md bg-orange-500 transition-all duration-500 sm:w-4"
            :style="{ height: barHeightPercent(item.expense) }"
            :title="`${item.label} รายจ่าย ${formatBaht(item.expense)}`"
          />
        </div>
      </div>
    </div>

    <!-- Month Labels -->
    <div class="mt-2 grid grid-cols-6 gap-2 text-center sm:gap-3">
      <span
        v-for="item in items"
        :key="`${item.label}-label`"
        class="text-xs text-slate-500"
      >
        {{ item.label }}
      </span>
    </div>

    <!-- Legend -->
    <div class="mt-4 flex items-center gap-3 text-xs text-slate-500">
      <span class="inline-flex items-center gap-1.5">
        <span class="h-2.5 w-2.5 rounded-xs bg-secondary" aria-hidden="true" />
        รายรับ
      </span>
      <span aria-hidden="true">·</span>
      <span class="inline-flex items-center gap-1.5">
        <span class="h-2.5 w-2.5 rounded-xs bg-orange-500" aria-hidden="true" />
        รายจ่าย
      </span>
    </div>
  </section>
</template>
