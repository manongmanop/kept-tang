<script setup>
defineProps({
  categories: {
    type: Array,
    required: true,
  },
})

function formatCurrency(val) {
  return `฿${val.toLocaleString('en-US')}`
}

function getPercent(spent, limit) {
  if (limit <= 0) return 0
  return Math.min(100, Math.round((spent / limit) * 100))
}

function getBarColor(spent, limit) {
  const ratio = limit > 0 ? spent / limit : 0
  if (ratio > 1) return '#D32F2F'
  if (ratio >= 0.85) return '#F28C28'
  return '#2196F3'
}
</script>

<template>
  <section
    class="bg-white border border-[#D3E6F8] rounded-[16px] p-4 shadow-[0_1px_3px_0_rgba(13,71,161,0.08)] flex flex-col gap-4"
  >
    <h2 class="text-[16px] font-bold text-[#0D47A1]">งบตามหมวด</h2>

    <div
      v-for="cat in categories"
      :key="cat.id"
      class="flex flex-col gap-1.5"
    >
      <div class="flex items-center justify-between text-[14px]">
        <span class="text-[#0D47A1]">{{ cat.name }}</span>
        <span
          class="font-bold"
          :class="cat.spent > cat.limit ? 'text-[#C62828]' : 'text-[#0D47A1]'"
        >
          {{ formatCurrency(cat.spent) }} / {{ formatCurrency(cat.limit) }}
        </span>
      </div>

      <div class="w-full h-2 bg-[#E3F2FD] rounded-full overflow-hidden">
        <div
          class="h-full rounded-full transition-all duration-300"
          :style="{
            width: `${getPercent(cat.spent, cat.limit)}%`,
            backgroundColor: getBarColor(cat.spent, cat.limit),
          }"
        />
      </div>
    </div>
  </section>
</template>
