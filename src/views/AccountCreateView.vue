<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import AccountHeader from '../components/sections/accounts/AccountHeader.vue'
import AccountFormCard from '../components/sections/accounts/AccountFormCard.vue'

const router = useRouter()

const accountType = ref('bank')
const bank = ref('ธนาคารไทยพาณิชย์')
const name = ref('บัญชีเก็บเงิน')
const last4 = ref('7730')
const balance = ref('21,950.00')
const color = ref('#90CAF9')

function handleSave() {
  router.push('/accounts')
}
</script>

<template>
  <div class="min-h-screen bg-[#E3F2FD] text-[#0D47A1] flex justify-center">
    <div class="w-full max-w-[390px] min-h-screen flex flex-col">
      <AccountHeader title="เพิ่มบัญชี" @back="router.back()" />

      <main class="flex-1 flex flex-col gap-3 px-4 py-2 overflow-y-auto">
        <AccountFormCard
          v-model:account-type="accountType"
          v-model:bank="bank"
          v-model:name="name"
          v-model:last4="last4"
          v-model:balance="balance"
          v-model:color="color"
        />

        <p class="text-[12px] text-[#546E7A] px-1 leading-relaxed">
          เก็บเลขบัญชีเพียง 4 ตัวท้าย เพื่อความปลอดภัย และใช้จับคู่กับสลิปอัตโนมัติ
        </p>
      </main>

      <footer class="px-4 pt-3 pb-8 grid grid-cols-2 gap-3">
        <button
          type="button"
          class="h-12 rounded-[12px] border border-[#90CAF9] bg-white text-[#0D47A1] text-[14px] font-semibold cursor-pointer"
          @click="router.back()"
        >
          ยกเลิก
        </button>
        <button
          type="button"
          class="h-12 rounded-[12px] bg-[#0D47A1] text-white text-[14px] font-semibold cursor-pointer"
          @click="handleSave"
        >
          บันทึกบัญชี
        </button>
      </footer>
    </div>
  </div>
</template>
