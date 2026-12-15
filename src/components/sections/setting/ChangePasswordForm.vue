
<script setup>
import { computed, reactive } from 'vue'

import PasswordInput from './PasswordInput.vue'
import PasswordStrength from './PasswordStrength.vue'
import PasswordRequirements from './PasswordRequirements.vue'

const props = defineProps({
  loading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['submit'])

const form = reactive({
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
})

const errors = reactive({
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
})

const isPasswordValid = computed(() => {
  return (
    form.newPassword.length >= 8 &&
    /\d/.test(form.newPassword)
  )
})

function validateForm() {
  errors.currentPassword = ''
  errors.newPassword = ''
  errors.confirmPassword = ''

  if (!form.currentPassword) {
    errors.currentPassword = 'กรุณากรอกรหัสผ่านปัจจุบัน'
  }

  if (!form.newPassword) {
    errors.newPassword = 'กรุณากรอกรหัสผ่านใหม่'
  } else if (!isPasswordValid.value) {
    errors.newPassword = 'รหัสผ่านใหม่ยังไม่ตรงตามเงื่อนไข'
  } else if (form.newPassword === form.currentPassword) {
    errors.newPassword = 'รหัสผ่านใหม่ต้องไม่ซ้ำกับรหัสผ่านเดิม'
  }

  if (!form.confirmPassword) {
    errors.confirmPassword = 'กรุณายืนยันรหัสผ่านใหม่'
  } else if (form.confirmPassword !== form.newPassword) {
    errors.confirmPassword = 'รหัสผ่านไม่ตรงกัน'
  }

  return !Object.values(errors).some(Boolean)
}

function handleSubmit() {
  if (props.loading || !validateForm()) return

  emit('submit', {
    currentPassword: form.currentPassword,
    newPassword: form.newPassword,
  })
}
defineExpose({
  handleSubmit,
})
</script>

<template>
  <form class="space-y-6" @submit.prevent="handleSubmit">
    <section class="space-y-6 rounded-3xl bg-white p-5 shadow-sm">
      <PasswordInput
        v-model="form.currentPassword"
        label="รหัสผ่านปัจจุบัน"
        placeholder="กรอกรหัสผ่านปัจจุบัน"
        :error="errors.currentPassword"
      />

      <div class="space-y-3">
        <PasswordInput
          v-model="form.newPassword"
          label="รหัสผ่านใหม่"
          placeholder="กรอกรหัสผ่านใหม่"
          :error="errors.newPassword"
        />

        <PasswordStrength :password="form.newPassword" />
      </div>

      <PasswordInput
        v-model="form.confirmPassword"
        label="ยืนยันรหัสผ่านใหม่"
        placeholder="กรอกรหัสผ่านใหม่อีกครั้ง"
        :error="errors.confirmPassword"
      />
    </section>

    <PasswordRequirements :password="form.newPassword" />

    <button type="submit" class="hidden">
      อัปเดตรหัสผ่าน
    </button>
  </form>
</template>
