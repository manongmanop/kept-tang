<script setup>
import { computed } from 'vue'
import { formatBaht } from '../../../utils/formatCurrency.js'

const RADIUS = 44
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const props = defineProps({
  totalExpense: {
    type: Number,
    required: true,
  },
  categories: {
    type: Array,
    required: true,
  },
})

const formattedTotal = computed(() => formatBaht(props.totalExpense))

const donutSegments = computed(() => {
  let cumulativePercent = 0

  return props.categories.map(category => {
    const percent = Math.max(Number(category.percent) || 0, 0)
    const length = (percent / 100) * CIRCUMFERENCE
    const offset = -(cumulativePercent / 100) * CIRCUMFERENCE
    cumulativePercent += percent

    return {
      ...category,
      strokeDasharray: `${length} ${CIRCUMFERENCE}`,
      strokeDashoffset: offset,
    }
  })
})
</script>

<template>
  <section
    aria-label="สัดส่วนรายจ่าย"
    class="rounded-2xl border border-border/50 bg-white p-5 shadow-xs"
  >
    <h2 class="text-sm font-bold text-primary">
      สัดส่วนรายจ่าย
    </h2>

    <div class="mt-4 flex items-center gap-5 sm:gap-7">
      <!-- Donut Chart -->
      <div class="relative h-32 w-32 shrink-0 sm:h-36 sm:w-36">
        <svg
          viewBox="0 0 120 120"
          class="h-full w-full -rotate-90"
          role="img"
          :aria-label="`กราฟวงกลมสัดส่วนรายจ่ายรวม ${formattedTotal}`"
        >
          <circle
            cx="60"
            cy="60"
            :r="RADIUS"
            fill="none"
            stroke="#E3F2FD"
            stroke-width="20"
          />
          <circle
            v-for="segment in donutSegments"
            :key="segment.key"
            cx="60"
            cy="60"
            :r="RADIUS"
            fill="none"
            :stroke="segment.color"
            stroke-width="20"
            :stroke-dasharray="segment.strokeDasharray"
            :stroke-dashoffset="segment.strokeDashoffset"
          />
        </svg>

        <div class="absolute inset-0 flex items-center justify-center">
          <span class="text-xs font-bold text-primary sm:text-sm">
            {{ formattedTotal }}
          </span>
        </div>
      </div>

      <!-- Category Legend -->
      <ul class="min-w-0 flex-1 space-y-2 text-xs sm:text-sm">
        <li
          v-for="category in categories"
          :key="category.key"
          class="flex items-center gap-2 text-primary"
        >
          <span
            class="h-2.5 w-2.5 shrink-0 rounded-xs"
            :style="{ backgroundColor: category.color }"
            aria-hidden="true"
          />
          <span class="truncate font-medium">
            {{ category.label }} {{ category.percent }}%
          </span>
        </li>
      </ul>
    </div>
  </section>
</template>
