<script setup>
import { computed } from 'vue'

const props = defineProps({
  categories: {
    type: Array,
    required: true,
  },
  totalBudget: {
    type: Number,
    required: true,
  },
})

const emit = defineEmits(['update-limit'])

const allocatedTotal = computed(() =>
  props.categories.reduce((sum, cat) => sum + (Number(cat.limit) || 0), 0)
)

const unallocated = computed(() => props.totalBudget - allocatedTotal.value)
const isOverBudget = computed(() => allocatedTotal.value > props.totalBudget)

const progressPercent = computed(() => {
  if (props.totalBudget <= 0) return 0
  return Math.min(100, Math.round((allocatedTotal.value / props.totalBudget) * 100))
})

function onLimitInput(id, event) {
  const raw = event.target.value.replace(/[^0-9]/g, '')
  emit('update-limit', { id, limit: raw ? Number(raw) : 0 })
}

function formatCurrency(val) {
  return `฿${Math.abs(val).toLocaleString('en-US')}`
}
</script>

<template>
  <section
    class="bg-white border border-[#D3E6F8] rounded-[16px] p-4 shadow-[0_1px_3px_0_rgba(13,71,161,0.08)] flex flex-col gap-3.5"
  >
    <div class="flex items-center justify-between">
      <h2 class="text-[15px] font-bold text-[#0D47A1]">แบ่งงบตามหมวด</h2>
      <span class="text-[12px] text-[#4A6580]">เปิดเตือนที่ 80%</span>
    </div>

    <!-- Category Rows -->
    <div class="flex flex-col gap-3">
      <div
        v-for="cat in categories"
        :key="cat.id"
        class="flex items-center gap-2.5"
      >
        <span
          class="w-2.5 h-2.5 rounded-full shrink-0"
          :style="{ backgroundColor: cat.color }"
        />
        <span class="flex-1 text-[14px] text-[#0D47A1] truncate">
          {{ cat.name }}
        </span>
        <input
          type="text"
          inputmode="numeric"
          :value="cat.limit.toLocaleString('en-US')"
          class="w-[116px] h-10 px-3 rounded-[12px] border border-[#90CAF9] text-right text-[14px] font-semibold text-[#0D47A1] focus:outline-none focus:border-[#2196F3]"
          @input="onLimitInput(cat.id, $event)"
        />
      </div>
    </div>

    <div class="border-t border-[#E3F2FD] pt-3 flex flex-col gap-2">
      <div class="flex items-center justify-between text-[14px]">
        <span class="text-[#0D47A1]">จัดสรรแล้ว</span>
        <span
          class="font-bold"
          :class="isOverBudget ? 'text-[#C62828]' : 'text-[#0D47A1]'"
        >
          {{ formatCurrency(allocatedTotal) }}
        </span>
      </div>

      <div class="w-full h-2 bg-[#E3F2FD] rounded-full overflow-hidden">
        <div
          class="h-full rounded-full transition-all duration-300"
          :class="isOverBudget ? 'bg-[#D32F2F]' : 'bg-[#2196F3]'"
          :style="{ width: `${progressPercent}%` }"
        />
      </div>

      <div
        class="text-[12px]"
        :class="isOverBudget ? 'text-[#D32F2F] font-semibold' : 'text-[#4A6580]'"
      >
        <template v-if="isOverBudget">
          เกินงบรวม {{ formatCurrency(unallocated) }} · กรุณาปรับยอดก่อนบันทึก
        </template>
        <template v-else>
          ยังไม่จัดสรร {{ formatCurrency(unallocated) }} · ไม่เกินงบรวม
        </template>
      </div>
    </div>
  </section>
</template>
