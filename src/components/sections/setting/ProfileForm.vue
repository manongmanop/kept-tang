
<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])

const errors = ref({})

function updateField(field, value) {
  emit('update:modelValue', {
    ...props.modelValue,
    [field]: value,
  })

  if (errors.value[field]) {
    errors.value[field] = ''
  }
}

function validateForm() {
  const nextErrors = {}

  if (!props.modelValue.name?.trim()) {
    nextErrors.name = 'กรุณากรอกชื่อ-นามสกุล'
  }

  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      props.modelValue.email || '',
    )
  ) {
    nextErrors.email = 'กรุณากรอกอีเมลให้ถูกต้อง'
  }

  const phone = (props.modelValue.phone || '').replace(/[-\s]/g, '')

  if (!/^0\d{9}$/.test(phone)) {
    nextErrors.phone = 'กรุณากรอกเบอร์โทรศัพท์ 10 หลัก'
  }

  errors.value = nextErrors

  return Object.keys(nextErrors).length === 0
}

defineExpose({
  validateForm,
})

watch(
  () => props.modelValue,
  () => {
    // Keep form values reactive from parent
  },
)
</script>

<template>
  <section class="space-y-5 rounded-3xl bg-white p-5 shadow-sm">
    <div class="space-y-2">
      <label class="font-semibold text-[#0D47A1]">
        ชื่อ-นามสกุล
      </label>

      <input
        type="text"
        :value="modelValue.name"
        @input="updateField('name', $event.target.value)"
        class="w-full rounded-2xl border px-4 py-4
        text-[#0D47A1] outline-none focus:border-[#2196F3]"
        :class="errors.name ? 'border-red-400' : 'border-[#90CAF9]'"
        placeholder="กรอกชื่อ-นามสกุล"
      />

      <p v-if="errors.name" class="text-sm text-red-500">
        {{ errors.name }}
      </p>
    </div>

    <div class="space-y-2">
      <label class="font-semibold text-[#0D47A1]">
        อีเมล
      </label>

      <input
        type="email"
        :value="modelValue.email"
        @input="updateField('email', $event.target.value)"
        class="w-full rounded-2xl border px-4 py-4
        text-[#0D47A1] outline-none focus:border-[#2196F3]"
        :class="errors.email ? 'border-red-400' : 'border-[#90CAF9]'"
        placeholder="example@email.com"
      />

      <p v-if="errors.email" class="text-sm text-red-500">
        {{ errors.email }}
      </p>
    </div>

    <div class="space-y-2">
      <label class="font-semibold text-[#0D47A1]">
        เบอร์โทรศัพท์
      </label>

      <input
        type="tel"
        :value="modelValue.phone"
        @input="updateField('phone', $event.target.value)"
        class="w-full rounded-2xl border px-4 py-4
        text-[#0D47A1] outline-none focus:border-[#2196F3]"
        :class="errors.phone ? 'border-red-400' : 'border-[#90CAF9]'"
        placeholder="081-234-5678"
      />

      <p v-if="errors.phone" class="text-sm text-red-500">
        {{ errors.phone }}
      </p>
    </div>
  </section>
</template>
