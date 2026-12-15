<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Form State
const username = ref('')
const password = ref('')
const rememberMe = ref(false)

// UI State
const showPassword = ref(false)
const isLoading = ref(false)
const errorMessage = ref('')

// Submit Form
const handleLogin = async () => {
  errorMessage.value = ''

  if (!username.value || !password.value) {
    errorMessage.value = 'กรุณากรอกอีเมลและรหัสผ่าน'
    return
  }

  isLoading.value = true

  try {
    // TODO: เชื่อมต่อ Login API ในภายหลัง
    console.log({
      username: username.value,
      password: password.value,
      rememberMe: rememberMe.value,
    })

    router.push('/home')

  } catch (error) {
    errorMessage.value = 'เกิดข้อผิดพลาด กรุณาลองใหม่'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="w-full text-left">

    <h2 class="mb-7 text-xl font-bold text-[#0D47A1] text-left">
      เข้าสู่ระบบ
    </h2>

    <form @submit.prevent="handleLogin" class="space-y-5">

      <!-- Username -->
      <div>
        <label
          for="username"
          class="mb-2 block text-sm font-semibold text-primary"
        >
          อีเมลหรือชื่อผู้ใช้
        </label>

        <input
          id="username"
          v-model.trim="username"
          type="text"
          placeholder="nun@example.com"
          autocomplete="username"
          required
          class="w-full rounded-xl border border-border
                 px-3 py-3 text-sm text-primary
                 outline-none transition
                 focus:border-primary focus:ring-2
                 focus:ring-primary/10"
        />
      </div>

      <!-- Password -->
      <div>
        <label
          for="password"
          class="mb-2 block text-sm font-semibold text-primary"
        >
          รหัสผ่าน
        </label>

        <div class="relative">
          <input
            id="password"
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            placeholder="กรอกรหัสผ่าน"
            autocomplete="current-password"
            required
            class="w-full rounded-xl border border-border
                   px-3 py-3 pr-16 text-sm text-primary
                   outline-none transition
                   focus:border-primary focus:ring-2
                   focus:ring-primary/10"
          />

          <button
            type="button"
            @click="showPassword = !showPassword"
            class="absolute right-3 top-1/2
                   -translate-y-1/2 text-xs
                   font-semibold text-primary"
          >
            {{ showPassword ? 'ซ่อน' : 'แสดง' }}
          </button>
        </div>
      </div>

      <!-- Remember Me / Forgot Password -->
      <div class="flex items-center justify-between text-sm">

        <label class="flex cursor-pointer items-center gap-2">
          <input
            v-model="rememberMe"
            type="checkbox"
            class="h-4 w-4 accent-primary"
          />

          <span class="text-slate-600">
            จดจำฉัน
          </span>
        </label>

        <RouterLink
            to="/forgot-password"
            class="text-sm font-semibold text-primary hover:underline"
        >
             ลืมรหัสผ่าน?
        </RouterLink>

      </div>

      <!-- Error Message -->
      <p
        v-if="errorMessage"
        class="text-sm text-red-600"
        role="alert"
      >
        {{ errorMessage }}
      </p>

      <!-- Login Button -->
      <button
        type="submit"
        :disabled="isLoading"
        class="w-full rounded-xl bg-primary
               px-5 py-4 font-semibold text-white
               transition hover:bg-blue-900
               disabled:cursor-not-allowed
               disabled:opacity-60"
      >
        {{ isLoading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ' }}
      </button>

      <!-- Google Button -->
      <button
        type="button"
        class="w-full rounded-xl border border-border
               bg-white px-5 py-4 text-sm font-semibold
               text-primary transition
               hover:bg-surface"
      >
        ดำเนินการต่อด้วย Google
      </button>

    </form>

    <!-- Register -->
    <p class="mt-8 text-center text-sm text-slate-500">
      ยังไม่มีบัญชี?
     <RouterLink
        to="/register"
        class="font-bold text-primary hover:underline"
    >
        สมัครสมาชิก
    </RouterLink>
    </p>

  </div>
</template>