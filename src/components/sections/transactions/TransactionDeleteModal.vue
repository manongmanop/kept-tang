<script setup>
defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  transaction: {
    type: Object,
    default: null,
  },
  selectedCount: {
    type: Number,
    default: 0,
  },
})

defineEmits(['close', 'confirm'])

function formatAmount(t) {
  if (!t) return ''
  const prefix = t.type === 'income' ? '+' : '-'
  return `${prefix}฿${Number(t.amount).toLocaleString('en-US', {
    minimumFractionDigits: 2,
  })}`
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="show"
      class="fixed inset-0 z-[60] bg-black/40 flex items-center justify-center px-5"
      @click.self="$emit('close')"
    >
      <div
        class="w-full max-w-[330px] bg-white rounded-[20px] p-5 flex flex-col gap-4 shadow-xl"
      >
        <div class="flex flex-col gap-2">
          <h2 class="text-[18px] font-bold text-[#0D47A1]">
            {{
              selectedCount > 1
                ? `ลบ ${selectedCount} รายการที่เลือก?`
                : 'ลบรายการนี้?'
            }}
          </h2>
          <p class="text-[13px] text-[#4A6580] leading-relaxed">
            <template v-if="selectedCount > 1">
              ทั้ง {{ selectedCount }} รายการจะถูกลบ และยอดคงเหลือจะคำนวณใหม่
              ย้อนกลับได้ภายใน 10 วินาที
            </template>
            <template v-else-if="transaction">
              “{{ transaction.title }} {{ formatAmount(transaction) }}” จะถูกลบ
              และยอดคงเหลือจะคำนวณใหม่ ย้อนกลับได้ภายใน 10 วินาที
            </template>
          </p>
        </div>

        <div class="flex flex-col gap-2.5">
          <button
            type="button"
            class="w-full h-12 rounded-[12px] bg-[#C62828] text-white text-[14px] font-semibold cursor-pointer"
            @click="$emit('confirm')"
          >
            ลบรายการ
          </button>
          <button
            type="button"
            class="w-full h-12 rounded-[12px] border border-[#90CAF9] bg-white text-[#0D47A1] text-[14px] font-semibold cursor-pointer"
            @click="$emit('close')"
          >
            ยกเลิก
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
