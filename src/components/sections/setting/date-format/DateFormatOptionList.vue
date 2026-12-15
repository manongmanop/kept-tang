<script setup>
defineProps({
  modelValue: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])

const formats = [
  {
    value: 'th-short',
    label: '3 ธ.ค. 2569',
    description: 'พ.ศ. แบบย่อ',
  },
  {
    value: 'th-full',
    label: '3 ธันวาคม 2569',
    description: 'พ.ศ. แบบเต็ม',
  },
  {
    value: 'th-numeric',
    label: '03/12/2569',
    description: 'วัน/เดือน/พ.ศ.',
  },
  {
    value: 'en-short',
    label: '3 Dec 2026',
    description: 'ค.ศ. แบบย่อ',
  },
  {
    value: 'iso',
    label: '2026-12-03',
    description: 'ปี-เดือน-วัน',
  },
]
</script>

<template>
  <div class="space-y-3">
    <button
      v-for="format in formats"
      :key="format.value"
      type="button"
      @click="emit('update:modelValue', format.value)"
      class="flex w-full items-center justify-between rounded-3xl border-2 p-4 text-left transition"
      :class="modelValue === format.value
        ? 'border-[#2196F3] bg-[#E3F2FD]'
        : 'border-[#DCEAF5] bg-white hover:bg-slate-50'"
    >
      <div>
        <p class="font-bold text-[#0D47A1]">
          {{ format.label }}
        </p>

        <p class="mt-1 text-sm text-slate-500">
          {{ format.description }}
        </p>
      </div>

      <span
        v-if="modelValue === format.value"
        class="text-2xl font-bold text-[#0D47A1]"
      >
        ✓
      </span>
    </button>
  </div>
</template>