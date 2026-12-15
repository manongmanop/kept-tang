
<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Form State
const fullName = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const acceptTerms = ref(false)

// UI State
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const errorMessage = ref('')
const successMessage = ref('')
const isLoading = ref(false)

// Validation
const isEmailValid = computed(() => {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailPattern.test(email.value)
})

const isPasswordValid = computed(() => {
  return password.value.length >= 8
})

// Register Handler
const handleRegister = async () => {
  errorMessage.value = ''
  successMessage.value = ''

  // Check empty fields
  if (
    !fullName.value.trim() ||
    !email.value.trim() ||
    !password.value ||
    !confirmPassword.value
  ) {
    errorMessage.value = 'กรุณากรอกข้อมูลให้ครบทุกช่อง'
    return
  }

  // Validate email
  if (!isEmailValid.value) {
    errorMessage.value = 'รูปแบบอีเมลไม่ถูกต้อง'
    return
  }

  // Validate password
  if (!isPasswordValid.value) {
    errorMessage.value = 'รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร'
    return
  }

  // Confirm password
  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'รหัสผ่านทั้งสองช่องไม่ตรงกัน'
    return
  }

  // Accept terms
  if (!acceptTerms.value) {
    errorMessage.value = 'กรุณายอมรับเงื่อนไขการใช้งาน'
    return
  }

  isLoading.value = true

  try {
    // TODO: Connect Register API here

    // Mock response for frontend testing
    await new Promise(resolve => setTimeout(resolve, 800))

    successMessage.value = 'สมัครสมาชิกสำเร็จ กำลังพาไปหน้าเข้าสู่ระบบ...'
    router.push('/')

    // Do not log or store the password in frontend logs

  } catch (error) {
    errorMessage.value = 'เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="w-full text-left">

    <!-- Heading -->
    <div class="mb-6">
      <h2 class="text-2xl font-bold text-primary">
        สร้างบัญชีใหม่
      </h2>

      <p class="mt-2 text-sm text-slate-500">
        เริ่มต้นจัดการรายรับรายจ่ายของคุณได้ง่าย ๆ
      </p>
    </div>

    <form @submit.prevent="handleRegister" class="space-y-4">

      <!-- Full Name -->
      <div>
        <label
          for="fullName"
          class="mb-2 block text-sm font-semibold text-primary"
        >
          ชื่อ-นามสกุล
        </label>

        <input
          id="fullName"
          v-model.trim="fullName"
          type="text"
          placeholder="กรอกชื่อ-นามสกุล"
          autocomplete="name"
          required
          class="w-full rounded-xl border border-border px-4 py-3
                 text-sm text-primary outline-none transition
                 focus:border-primary focus:ring-2 focus:ring-primary/10"
        />
      </div>

      <!-- Email -->
      <div>
        <label
          for="registerEmail"
          class="mb-2 block text-sm font-semibold text-primary"
        >
          อีเมล
        </label>

        <input
          id="registerEmail"
          v-model.trim="email"
          type="email"
          placeholder="example@email.com"
          autocomplete="email"
          required
          class="w-full rounded-xl border border-border px-4 py-3
                 text-sm text-primary outline-none transition
                 focus:border-primary focus:ring-2 focus:ring-primary/10"
        />
      </div>

      <!-- Password -->
      <div>
        <label
          for="registerPassword"
          class="mb-2 block text-sm font-semibold text-primary"
        >
          รหัสผ่าน
        </label>

        <div class="relative">
          <input
            id="registerPassword"
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            placeholder="อย่างน้อย 8 ตัวอักษร"
            autocomplete="new-password"
            required
            class="w-full rounded-xl border border-border px-4 py-3 pr-16
                   text-sm text-primary outline-none transition
                   focus:border-primary focus:ring-2 focus:ring-primary/10"
          />

          <button
            type="button"
            @click="showPassword = !showPassword"
            class="absolute right-4 top-1/2 -translate-y-1/2
                   text-xs font-semibold text-primary"
          >
            {{ showPassword ? 'ซ่อน' : 'แสดง' }}
          </button>
        </div>

        <p class="mt-1 text-xs text-slate-400">
          ใช้รหัสผ่านอย่างน้อย 8 ตัวอักษร
        </p>
      </div>

      <!-- Confirm Password -->
      <div>
        <label
          for="confirmPassword"
          class="mb-2 block text-sm font-semibold text-primary"
        >
          ยืนยันรหัสผ่าน
        </label>

        <div class="relative">
          <input
            id="confirmPassword"
            v-model="confirmPassword"
            :type="showConfirmPassword ? 'text' : 'password'"
            placeholder="กรอกรหัสผ่านอีกครั้ง"
            autocomplete="new-password"
            required
            class="w-full rounded-xl border border-border px-4 py-3 pr-16
                   text-sm text-primary outline-none transition
                   focus:border-primary focus:ring-2 focus:ring-primary/10"
          />

          <button
            type="button"
            @click="showConfirmPassword = !showConfirmPassword"
            class="absolute right-4 top-1/2 -translate-y-1/2
                   text-xs font-semibold text-primary"
          >
            {{ showConfirmPassword ? 'ซ่อน' : 'แสดง' }}
          </button>
        </div>
      </div>

      <!-- Terms -->
      <div class="flex items-start gap-2">
        <input
          id="acceptTerms"
          v-model="acceptTerms"
          type="checkbox"
          required
          class="mt-1 h-4 w-4 shrink-0 accent-primary"
        />

        <label
          for="acceptTerms"
          class="text-sm leading-relaxed text-slate-600"
        >
          ฉันยอมรับ
          <a href="#terms" class="font-semibold text-primary hover:underline">
            เงื่อนไขการใช้งาน
          </a>
          และ
          <a href="#privacy" class="font-semibold text-primary hover:underline">
            นโยบายความเป็นส่วนตัว
          </a>
        </label>
      </div>

      <!-- Error -->
      <div
        v-if="errorMessage"
        class="rounded-lg bg-red-50 p-3 text-sm text-red-600"
        role="alert"
      >
        {{ errorMessage }}
      </div>

      <!-- Success -->
      <div
        v-if="successMessage"
        class="rounded-lg bg-green-50 p-3 text-sm text-green-700"
        role="status"
      >
        {{ successMessage }}
      </div>

      <!-- Submit -->
      <button
        type="submit"
        :disabled="isLoading"
        class="w-full rounded-xl bg-primary px-5 py-4
               font-semibold text-white transition
               hover:bg-blue-900 disabled:opacity-60"
      >
        {{ isLoading ? 'กำลังสมัครสมาชิก...' : 'สมัครสมาชิก' }}
      </button>

    </form>

    <!-- Login Link -->
    <p class="mt-6 text-center text-sm text-slate-500">
      มีบัญชีอยู่แล้ว?

      <RouterLink
        to="/"
        class="font-bold text-primary hover:underline"
    >
        เข้าสู่ระบบ
    </RouterLink>
    </p>

  </div>
</template>
