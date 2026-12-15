
<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  label: {
    type: String,
    required: true,
  },
  placeholder: {
    type: String,
    default: 'กรอกรหัสผ่าน',
  },
  error: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:modelValue'])

const showPassword = ref(false)

const inputType = computed(() =>
  showPassword.value ? 'text' : 'password'
)
</script>

<template>
  <div class="space-y-2">
    <label class="block text-sm font-semibold text-[#0D47A1]">
      {{ label }}
    </label>

    <div class="relative">
      <input
        :type="inputType"
        :value="modelValue"
        :placeholder="placeholder"
        autocomplete="current-password"
        @input="emit('update:modelValue', $event.target.value)"
        :class="[
          'w-full rounded-2xl border bg-white px-4 py-4 pr-12 text-base text-[#0D47A1] outline-none transition focus:ring-2 focus:ring-[#2196F3]/10',
          error
            ? 'border-red-400 focus:border-red-400'
            : 'border-[#90CAF9] focus:border-[#2196F3]'
        ]"
      />

      <button
        type="button"
        class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
        :aria-label="showPassword ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน'"
        @click="showPassword = !showPassword"
      >
        <svg
          v-if="!showPassword"
          xmlns="http://www.w3.org/2000/svg"
          class="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>

        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          class="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="m3 3 18 18" />
          <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
          <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a16 16 0 0 1-3.1 3.8" />
          <path d="M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7c1.2 0 2.3-.2 3.3-.6" />
        </svg>
      </button>
    </div>

    <p v-if="error" class="text-xs text-red-500">
      {{ error }}
    </p>
  </div>
</template>
