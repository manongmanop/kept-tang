
<script setup>
import { computed } from 'vue'

const props = defineProps({
  password: {
    type: String,
    default: '',
  },
})

const requirements = computed(() => [
  {
    label: 'อย่างน้อย 8 ตัวอักษร',
    valid: props.password.length >= 8,
  },
  {
    label: 'มีตัวเลขอย่างน้อย 1 ตัว',
    valid: /\d/.test(props.password),
  },
  {
    label: 'มีตัวอักษรพิมพ์ใหญ่ 1 ตัว (แนะนำ)',
    valid: /[A-Z]/.test(props.password),
  },
])
</script>

<template>
  <div class="rounded-2xl bg-white p-5 shadow-sm">
    <h3 class="mb-4 font-bold text-[#0D47A1]">
      เงื่อนไขรหัสผ่าน
    </h3>

    <ul class="space-y-3">
      <li
        v-for="item in requirements"
        :key="item.label"
        class="flex items-center gap-3 text-sm"
      >
        <span
          :class="item.valid ? 'text-green-600' : 'text-slate-400'"
          class="text-lg"
        >
          {{ item.valid ? '✓' : '○' }}
        </span>

        <span
          :class="item.valid ? 'text-green-700' : 'text-slate-500'"
        >
          {{ item.label }}
        </span>
      </li>
    </ul>
  </div>
</template>
