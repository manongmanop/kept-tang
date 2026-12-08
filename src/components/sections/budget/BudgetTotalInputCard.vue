<script setup>
const props = defineProps({
  modelValue: {
    type: Number,
    required: true,
  },
  monthLabel: {
    type: String,
    default: 'งบรวมเดือนธันวาคม 2569',
  },
  previousMonthBudget: {
    type: Number,
    default: 40000,
  },
})

const emit = defineEmits(['update:modelValue'])

const presets = [
  { label: 'เท่าเดือนก่อน', value: props.previousMonthBudget },
  { label: '฿35,000', value: 35000 },
  { label: '฿45,000', value: 45000 },
]

function onInput(event) {
  const raw = event.target.value.replace(/[^0-9]/g, '')
  emit('update:modelValue', raw ? Number(raw) : 0)
}
</script>

<template>
  <section
    class="bg-white border border-[#D3E6F8] rounded-[16px] p-4 shadow-[0_1px_3px_0_rgba(13,71,161,0.08)] flex flex-col gap-3"
  >
    <div class="text-[13px] font-bold text-[#0D47A1]">
      {{ monthLabel }}
    </div>

    <div
      class="h-[60px] rounded-[14px] border border-[#90CAF9] flex items-center justify-center px-4"
    >
      <span class="text-[28px] font-bold text-[#0D47A1] mr-1.5">฿</span>
      <input
        type="text"
        inputmode="numeric"
        :value="modelValue.toLocaleString('en-US')"
        class="w-36 text-center text-[28px] font-bold text-[#0D47A1] bg-transparent focus:outline-none"
        @input="onInput"
      />
    </div>

    <div class="flex items-center gap-2">
      <button
        v-for="preset in presets"
        :key="preset.label"
        type="button"
        class="px-3.5 py-2 rounded-full bg-[#E3F2FD] text-[#0D47A1] text-[13px] font-semibold cursor-pointer active:scale-95 transition-transform"
        @click="$emit('update:modelValue', preset.value)"
      >
        {{ preset.label }}
      </button>
    </div>
  </section>
</template>
