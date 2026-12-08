
<script setup>
defineProps({
  transaction: {
    type: Object,
    required: true,
  },
})

function formatAmount(amount) {
  return new Intl.NumberFormat('th-TH').format(amount)
}
</script>

<template>
  <div
    class="flex items-center gap-3 border-b
           border-border/40 py-4 last:border-b-0"
  >
    <!-- Transaction Icon Placeholder -->
    <div
      class="flex h-12 w-12 shrink-0 items-center
             justify-center rounded-2xl bg-surface"
    >
      <span class="text-lg text-primary">
        {{ transaction.type === 'income' ? '↙' : '↗' }}
      </span>
    </div>

    <!-- Transaction Information -->
    <div class="min-w-0 flex-1">
      <h3 class="truncate text-sm font-bold text-primary sm:text-base">
        {{ transaction.title }}
      </h3>

      <p class="mt-1 text-xs text-slate-500 sm:text-sm">
        {{ transaction.time }} · {{ transaction.method }}
      </p>
    </div>

    <!-- Amount -->
    <p
      class="shrink-0 text-sm font-bold sm:text-base"
      :class="
        transaction.type === 'income'
          ? 'text-green-700'
          : 'text-red-600'
      "
    >
      {{ transaction.type === 'income' ? '+' : '-' }}฿{{ formatAmount(transaction.amount) }}
    </p>
  </div>
</template>
