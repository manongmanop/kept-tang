<script setup>
import { computed } from 'vue'
import { formatBaht } from '../../../utils/formatCurrency.js'

const props = defineProps({
  spent: {
    type: Number,
    required: true,
  },
  limit: {
    type: Number,
    required: true,
  },
  daysLeft: {
    type: Number,
    required: true,
  },
})

const usedPercent = computed(() => {
  if (props.limit <= 0) return 0
  return Math.round((props.spent / props.limit) * 100)
})

const progressWidth = computed(() => {
  return Math.min(Math.max(usedPercent.value, 0), 100)
})

const remainingAmount = computed(() => {
  return Math.max(props.limit - props.spent, 0)
})

const formattedRemaining = computed(() => formatBaht(remainingAmount.value))
</script>

<template>
  <section
    aria-label="งบเดือนนี้"
    class="rounded-2xl border border-border/50 bg-white p-5 shadow-xs"
  >
    <div class="flex items-center justify-between gap-2">
      <h2 class="text-sm font-bold text-primary">
        งบเดือนนี้
      </h2>
      <span class="text-sm font-semibold text-primary">
        {{ usedPercent }}%
      </span>
    </div>

    <div
      role="progressbar"
      :aria-valuenow="progressWidth"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-label="สัดส่วนการใช้งบประมาณเดือนนี้"
      class="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-surface"
    >
      <div
        class="h-full rounded-full bg-secondary transition-all duration-500"
        :style="{ width: `${progressWidth}%` }"
      />
    </div>

    <p class="mt-3 text-xs text-slate-500">
      เหลือ {{ formattedRemaining }} · อีก {{ daysLeft }} วัน
    </p>
  </section>
</template>
