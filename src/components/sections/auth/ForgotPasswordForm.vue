<script setup>
import { ref, computed, onUnmounted } from 'vue'

const COOLDOWN_SECONDS = 60
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const email = ref('')
const errorMessage = ref('')
const isLoading = ref(false)
const isSubmitted = ref(false)

// Countdown
const cooldown = ref(COOLDOWN_SECONDS)
const isCountingDown = ref(false)

let countdownInterval = null
let isUnmounted = false
let requestToken = 0

// Format Countdown MM:SS
const formattedCountdown = computed(() => {
  const minutes = Math.floor(cooldown.value / 60)
  const seconds = cooldown.value % 60

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
})

// Stop & Cleanup Countdown
function stopCooldown() {
  if (countdownInterval !== null) {
    clearInterval(countdownInterval)
    countdownInterval = null
  }
  isCountingDown.value = false
}

// Start Countdown
function startCooldown() {
  if (isUnmounted) return

  stopCooldown()

  cooldown.value = COOLDOWN_SECONDS
  isCountingDown.value = true

  countdownInterval = setInterval(() => {
    if (isUnmounted) {
      stopCooldown()
      return
    }

    cooldown.value--

    if (cooldown.value <= 0) {
      cooldown.value = 0
      stopCooldown()
    }
  }, 1000)
}

// Cleanup Interval
onUnmounted(() => {
  isUnmounted = true
  requestToken++
  stopCooldown()
})

// Mask email
const maskedEmail = computed(() => {
  const [username, domain] = email.value.split('@')

  if (!username || !domain) return email.value

  const visible = username.slice(0, 2)

  return `${visible}${'•'.repeat(Math.min(Math.max(username.length - 2, 1), 6))}@${domain}`
})

// Submit form
const handleSubmit = async () => {
  if (isLoading.value) return

  errorMessage.value = ''

  const normalizedEmail = email.value.trim()
  if (!normalizedEmail) {
    errorMessage.value = 'กรุณากรอกอีเมลของคุณ'
    return
  }

  if (!EMAIL_PATTERN.test(normalizedEmail)) {
    errorMessage.value = 'รูปแบบอีเมลไม่ถูกต้อง'
    return
  }

  email.value = normalizedEmail
  const currentToken = ++requestToken
  isLoading.value = true

  try {
    // Mock request
    await new Promise(resolve => setTimeout(resolve, 1000))

    if (isUnmounted || currentToken !== requestToken) return

    isSubmitted.value = true
    startCooldown()
  } catch {
    if (!isUnmounted && currentToken === requestToken) {
      errorMessage.value = 'เกิดข้อผิดพลาด กรุณาลองใหม่'
    }
  } finally {
    if (!isUnmounted && currentToken === requestToken) {
      isLoading.value = false
    }
  }
}

// Resend email
async function handleResend() {
  if (isCountingDown.value || isLoading.value) return

  errorMessage.value = ''

  const currentToken = ++requestToken
  isLoading.value = true

  try {
    // Mock resend request
    await new Promise(resolve => setTimeout(resolve, 1000))

    if (isUnmounted || !isSubmitted.value || currentToken !== requestToken) return

    // Restart Countdown
    startCooldown()
  } catch (error) {
    console.error('Resend email failed:', error)
    if (!isUnmounted && currentToken === requestToken) {
      errorMessage.value = 'ไม่สามารถส่งอีเมลซ้ำได้ กรุณาลองใหม่อีกครั้ง'
    }
  } finally {
    if (!isUnmounted && currentToken === requestToken) {
      isLoading.value = false
    }
  }
}

// Back to form
const resetForm = () => {
  if (isLoading.value) return

  requestToken++
  stopCooldown()

  email.value = ''
  isSubmitted.value = false
  errorMessage.value = ''
  cooldown.value = COOLDOWN_SECONDS
}
</script>


<template>
  <div class="w-full">

    <!-- =========================
         STATE 1: REQUEST EMAIL
    ========================== -->
    <div v-if="!isSubmitted">

      <!-- Heading -->
      <div class="mb-8">
        <div class="mb-5 flex h-14 w-14 items-center justify-center
                    rounded-2xl bg-surface">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="text-primary"
          >
            <circle cx="7.5" cy="15.5" r="5.5" />
            <path d="m21 2-9.6 9.6" />
            <path d="m15.5 7.5 3 3L22 7l-3-3" />
          </svg>
        </div>

        <h2 class="text-2xl font-bold text-primary">
          ลืมรหัสผ่าน?
        </h2>

        <p class="mt-2 text-sm leading-relaxed text-slate-500">
          ไม่ต้องกังวล เราจะช่วยคุณกู้คืนบัญชี
          กรุณากรอกอีเมลที่ใช้สมัครสมาชิก
        </p>
      </div>

      <!-- Form -->
      <form @submit.prevent="handleSubmit" class="space-y-5">

        <div>
          <label
            for="resetEmail"
            class="mb-2 block text-sm font-semibold text-primary"
          >
            อีเมลของคุณ
          </label>

          <input
            id="resetEmail"
            v-model.trim="email"
            type="email"
            placeholder="example@email.com"
            autocomplete="email"
            :disabled="isLoading"
            required
            class="w-full rounded-xl border border-border
                   bg-white px-4 py-3.5 text-sm text-slate-700
                   outline-none transition
                   placeholder:text-slate-400
                   focus:border-primary
                   focus:ring-2 focus:ring-primary/10
                   disabled:cursor-not-allowed disabled:bg-slate-50"
          />
        </div>

        <!-- Error Message -->
        <div
          v-if="errorMessage"
          role="alert"
          class="rounded-xl bg-red-50 px-4 py-3
                 text-sm text-red-600"
        >
          {{ errorMessage }}
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          :disabled="isLoading"
          class="w-full rounded-xl bg-primary px-5 py-3.5
                 text-sm font-semibold text-white
                 transition hover:bg-blue-900
                 disabled:cursor-not-allowed
                 disabled:opacity-60"
        >
          {{ isLoading
            ? 'กำลังดำเนินการ...'
            : 'ส่งลิงก์รีเซ็ตรหัสผ่าน'
          }}
        </button>

      </form>

      <!-- Back to Login -->
      <div class="mt-7 text-center">
        <RouterLink
          to="/"
          class="inline-flex items-center gap-2
                 text-sm font-semibold text-primary
                 transition hover:text-blue-800"
        >
          <span aria-hidden="true">←</span>
          กลับไปหน้าเข้าสู่ระบบ
        </RouterLink>
      </div>

    </div>

    <!-- =========================
         STATE 2: EMAIL SENT
    ========================== -->
    <div
      v-else
      class="py-2 text-center"
    >

      <!-- Success Icon -->
      <div class="mx-auto mb-6 flex h-20 w-20
                  items-center justify-center
                  rounded-full bg-green-50"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="38"
          height="38"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#15803D"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
          <path d="m16 17 2 2 4-4" />
        </svg>
      </div>

      <h2 class="text-2xl font-bold text-primary">
        ตรวจสอบอีเมลของคุณ
      </h2>

      <p class="mt-3 text-sm leading-relaxed text-slate-500">
        หากอีเมลนี้ลงทะเบียนไว้กับระบบ
        คุณจะได้รับคำแนะนำในการรีเซ็ตรหัสผ่าน
      </p>

      <!-- Email Information -->
      <div class="my-6 rounded-xl border border-border
                  bg-surface/50 p-4">

        <p class="text-xs text-slate-500">
          อีเมลที่ส่งคำขอ
        </p>

        <p class="mt-2 font-semibold text-primary">
          {{ maskedEmail }}
        </p>

        <button
          type="button"
          :disabled="isCountingDown || isLoading"
          @click="handleResend"
          class="mt-3 text-sm font-semibold transition-colors duration-200"
          :class="
            isCountingDown || isLoading
              ? 'cursor-not-allowed text-gray-400'
              : 'cursor-pointer text-primary hover:underline'
          "
        >
          <template v-if="isLoading">
            กำลังส่งอีเมล...
          </template>

          <template v-else-if="isCountingDown">
            ส่งอีกครั้งได้ใน {{ formattedCountdown }}
          </template>

          <template v-else>
            ส่งอีเมลอีกครั้ง
          </template>
        </button>

      </div>

      <!-- Error Message (Resend) -->
      <div
        v-if="errorMessage"
        role="alert"
        class="mb-5 rounded-xl bg-red-50 px-4 py-3
               text-sm text-red-600"
      >
        {{ errorMessage }}
      </div>

      <!-- Back to Login -->
      <RouterLink
        to="/"
        class="block w-full rounded-xl bg-primary
               px-5 py-3.5 text-sm font-semibold
               text-white transition hover:bg-blue-900"
      >
        กลับไปหน้าเข้าสู่ระบบ
      </RouterLink>

      <!-- Try Again -->
      <button
        type="button"
        :disabled="isLoading"
        @click="resetForm"
        class="mt-5 text-sm font-semibold text-primary
               hover:underline disabled:cursor-not-allowed
               disabled:opacity-50"
      >
        ใช้อีเมลอื่น
      </button>

    </div>

  </div>
</template>
