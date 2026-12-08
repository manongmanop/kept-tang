<script setup>
import { computed } from 'vue'

const props = defineProps({
  totalBudget: {
    type: Number,
    required: true,
  },
  spent: {
    type: Number,
    required: true,
  },
})

defineEmits(['edit'])

const remaining = computed(() => Math.max(0, props.totalBudget - props.spent))
const progressPercent = computed(() => {
  if (props.totalBudget <= 0) return 0
  return Math.min(100, Math.round((props.spent / props.totalBudget) * 100))
})

function formatCurrency(val) {
  return `฿${val.toLocaleString('en-US')}`
}
</script>

<template>
  <section
    class="bg-white border border-[#D3E6F8] rounded-[16px] p-4 shadow-[0_1px_3px_0_rgba(13,71,161,0.08)] flex flex-col gap-2.5 cursor-pointer active:scale-[0.99] transition-transform"
    @click="$emit('edit')"
  >
    <div class="flex items-center justify-between">
      <span class="text-[13px] text-[#4A6580]">งบรวมเดือนนี้</span>
      <span class="text-[12px] font-semibold text-[#2196F3]">แก้ไขงบ</span>
    </div>

    <div class="text-[28px] font-bold text-[#0D47A1] leading-tight">
      {{ formatCurrency(totalBudget) }}
    </div>

    <!-- Progress Bar -->
    <div class="w-full h-2.5 bg-[#E3F2FD] rounded-full overflow-hidden">
      <div
        class="h-full bg-[#2196F3] rounded-full transition-all duration-300"
        :style="{ width: `${progressPercent}%` }"
      />
    </div>

    <div class="text-[13px] text-[#4A6580]">
      ใช้ไป {{ formatCurrency(spent) }} ·
      <span class="font-bold text-[#0D47A1]">
        เหลือ {{ formatCurrency(remaining) }}
      </span>
    </div>
  </section>
</template>
