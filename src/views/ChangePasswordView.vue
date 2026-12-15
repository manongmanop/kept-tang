
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import ChangePasswordForm from '../components/sections/setting/ChangePasswordForm.vue'
import PasswordActionBar from '../components/sections/setting/PasswordActionBar.vue'
import { usePassword } from '../composables/usePassword'

const router = useRouter()
const { changePassword } = usePassword()

const formRef = ref(null)
const loading = ref(false)
const feedback = ref('')
const feedbackType = ref('error')

function handleBack() {
  router.push({ name: 'setting' })
}

async function handleUpdatePassword(payload) {
  if (loading.value) return

  loading.value = true
  feedback.value = ''

  try {
    const result = await changePassword(payload)

    feedback.value = result.message
    feedbackType.value = result.success ? 'success' : 'error'

    if (result.success) {
      router.push({ name: 'setting' })
    }
  } catch (error) {
    console.error('Change password error:', error)

    feedback.value = 'ไม่สามารถเปลี่ยนรหัสผ่านได้ กรุณาลองอีกครั้ง'
    feedbackType.value = 'error'
  } finally {
    loading.value = false
  }
}

function handleSubmit() {
  formRef.value?.handleSubmit()
}
</script>

<template>
  <div class="min-h-screen bg-[#E3F2FD] pb-28">
    <main class="mx-auto w-full max-w-3xl px-4 py-6">
      <!-- Header -->
      <header class="mb-8 flex items-center gap-4">
        <button
          type="button"
          @click="handleBack"
          aria-label="กลับหน้าตั้งค่า"
          class="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#90CAF9] bg-white text-3xl font-bold text-[#0D47A1]"
        >
          ‹
        </button>

        <h1 class="text-2xl font-bold text-[#0D47A1]">
          เปลี่ยนรหัสผ่าน
        </h1>
      </header>

      <!-- Form -->
      <ChangePasswordForm
        ref="formRef"
        :loading="loading"
        @submit="handleUpdatePassword"
      />

      <!-- Feedback -->
      <div
        v-if="feedback"
        class="mt-5 rounded-xl p-4 text-sm"
        :class="feedbackType === 'success'
          ? 'bg-green-50 text-green-700'
          : 'bg-red-50 text-red-600'"
      >
        {{ feedback }}
      </div>
    </main>

    <!-- Action Bar -->
    <PasswordActionBar
      :loading="loading"
      @cancel="handleBack"
      @submit="handleSubmit"
    />
  </div>
</template>
