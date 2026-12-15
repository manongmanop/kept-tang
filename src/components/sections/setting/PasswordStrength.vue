
<script setup>
import { computed } from 'vue'

const props = defineProps({
  password: {
    type: String,
    default: '',
  },
})

const strength = computed(() => {
  const password = props.password
  let score = 0

  if (password.length >= 8) score++
  if (/\d/.test(password)) score++
  if (/[A-Z]/.test(password)) score++
  if (/[^A-Za-z0-9]/.test(password)) score++

  if (!password) {
    return { score: 0, label: '', width: '0%' }
  }

  if (score <= 1) {
    return { score, label: 'อ่อน', width: '25%' }
  }

  if (score <= 2) {
    return { score, label: 'ปานกลาง', width: '50%' }
  }

  if (score === 3) {
    return { score, label: 'ดี', width: '75%' }
  }

  return { score, label: 'แข็งแรง', width: '100%' }
})

const barColor = computed(() => {
  if (strength.value.score <= 1) return 'bg-red-500'
  if (strength.value.score === 2) return 'bg-yellow-500'
  if (strength.value.score === 3) return 'bg-blue-500'
  return 'bg-green-500'
})
</script>

<template>
  <div v-if="password" class="space-y-2">
    <div class="h-2 overflow-hidden rounded-full bg-[#E3F2FD]">
      <div
        class="h-full rounded-full transition-all duration-300"
        :class="barColor"
        :style="{ width: strength.width }"
      />
    </div>

    <p class="text-sm text-slate-500">
      ความปลอดภัย:
      <span class="font-medium text-[#0D47A1]">
        {{ strength.label }}
      </span>
    </p>
  </div>
</template>
