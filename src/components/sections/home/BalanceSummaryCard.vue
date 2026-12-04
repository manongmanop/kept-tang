<script setup>
import { computed } from 'vue'
import { formatBaht } from '../../../utils/formatCurrency.js'

const props = defineProps({
  periodLabel: {
    type: String,
    default: '',
  },
  balance: {
    type: Number,
    required: true,
  },
  income: {
    type: Number,
    required: true,
  },
  expense: {
    type: Number,
    required: true,
  },
})

const formattedBalance = computed(() => formatBaht(props.balance, { decimals: 2 }))
const formattedIncome = computed(() => formatBaht(Math.abs(props.income), { showSign: true }))
const formattedExpense = computed(() => formatBaht(-Math.abs(props.expense), { showSign: true }))
</script>

<template>
  <section
    aria-label="สรุปยอดคงเหลือ"
    class="rounded-3xl bg-primary p-6 text-white
           shadow-lg shadow-primary/20"
  >
    <p class="text-xs font-medium text-blue-100/90 sm:text-sm">
      ยอดคงเหลือรวม<span v-if="periodLabel"> · {{ periodLabel }}</span>
    </p>

    <p class="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
      {{ formattedBalance }}
    </p>

    <div
      class="mt-6 flex items-center justify-between gap-4
             text-xs font-medium text-blue-100 sm:text-sm"
    >
      <span>รายรับ {{ formattedIncome }}</span>
      <span>รายจ่าย {{ formattedExpense }}</span>
    </div>
  </section>
</template>
