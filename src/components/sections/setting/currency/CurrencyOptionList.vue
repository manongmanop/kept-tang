<script setup>
const props = defineProps({
  modelValue: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])

const currencies = [
  {
    code: 'THB',
    name: 'บาทไทย',
    symbol: '฿',
    balance: '฿1,234.50',
  },
  {
    code: 'USD',
    name: 'ดอลลาร์สหรัฐ',
    symbol: '$',
    balance: '$1,234.50',
  },
  {
    code: 'EUR',
    name: 'ยูโร',
    symbol: '€',
    balance: '€1,234.50',
  },
  {
    code: 'JPY',
    name: 'เยนญี่ปุ่น',
    symbol: '¥',
    balance: '¥1,235',
  },
  {
    code: 'CNY',
    name: 'หยวนจีน',
    symbol: '¥',
    balance: '¥1,234.50',
  },
]

function selectCurrency(code) {
  emit('update:modelValue', code)
}
</script>

<template>
  <div class="space-y-3">
    <button
      v-for="currency in currencies"
      :key="currency.code"
      type="button"
      @click="selectCurrency(currency.code)"
      class="flex w-full items-center justify-between gap-3 rounded-3xl border-2 p-3 text-left transition"
      :class="modelValue === currency.code
        ? 'border-[#2196F3] bg-[#E3F2FD]'
        : 'border-[#DCEAF5] bg-white hover:bg-slate-50'"
    >
      <div class="flex min-w-0 items-center gap-3">
        <span
          class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#90CAF9] bg-white text-xl font-bold text-[#0D47A1]"
        >
          {{ currency.symbol }}
        </span>

        <div class="min-w-0">
          <p class="font-bold text-[#0D47A1]">
            {{ currency.name }}
          </p>

          <p class="text-sm text-slate-500">
            {{ currency.code }}
          </p>
        </div>
      </div>

      <div class="flex shrink-0 flex-col items-end gap-1">
        <span class="font-bold text-[#0D47A1]">
          {{ currency.balance }}
        </span>

        <span
          v-if="modelValue === currency.code"
          class="text-2xl font-bold text-[#0D47A1]"
          aria-label="เลือกแล้ว"
        >
          ✓
        </span>
      </div>
    </button>
  </div>
</template>