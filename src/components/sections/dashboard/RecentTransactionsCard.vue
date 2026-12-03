<script setup>
import { formatBaht } from '../../../utils/formatCurrency.js'

defineProps({
  transactions: {
    type: Array,
    required: true,
  },
})

function formatTransactionAmount(item) {
  const signedAmount = item.type === 'income'
    ? Math.abs(item.amount)
    : -Math.abs(item.amount)

  return formatBaht(signedAmount, { showSign: true })
}
</script>

<template>
  <section
    aria-label="รายการล่าสุด"
    class="rounded-2xl border border-border/50 bg-white p-5 shadow-xs"
  >
    <h2 class="text-sm font-bold text-primary">
      รายการล่าสุด
    </h2>

    <p
      v-if="transactions.length === 0"
      class="py-8 text-center text-sm text-slate-400"
    >
      ยังไม่มีรายการล่าสุด
    </p>

    <ul v-else class="mt-2 divide-y divide-slate-100">
      <li
        v-for="item in transactions"
        :key="item.id"
        class="flex items-center justify-between gap-3 py-3.5 first:pt-2 last:pb-1"
      >
        <div class="flex min-w-0 items-center gap-3.5">
          <div
            class="h-11 w-11 shrink-0 rounded-xl bg-surface"
            aria-hidden="true"
          />

          <div class="min-w-0">
            <p class="truncate text-sm font-bold text-primary">
              {{ item.title }}
            </p>
            <p class="mt-0.5 truncate text-xs text-slate-500">
              {{ item.timeLabel }} · {{ item.method }}
            </p>
          </div>
        </div>

        <span
          class="shrink-0 text-sm font-bold"
          :class="item.type === 'income' ? 'text-green-700' : 'text-red-600'"
        >
          {{ formatTransactionAmount(item) }}
        </span>
      </li>
    </ul>
  </section>
</template>
