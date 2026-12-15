<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import CurrencyOptionList from '../components/sections/setting/currency/CurrencyOptionList.vue'
import CurrencySettingActions from '../components/sections/setting/currency/CurrencySettingActions.vue'

import { useAppSettings } from '../composables/useAppSettings'

const router = useRouter()

const { currency, setCurrency } = useAppSettings()

// เก็บค่าชั่วคราวก่อนกดยืนยัน
const selectedCurrency = ref(currency.value)

function handleCancel() {
  router.back()
}

function handleConfirm() {
  setCurrency(selectedCurrency.value)
  router.back()
}
</script>

<template>
  <div class="min-h-screen bg-[#E3F2FD]">
    <div class="mx-auto flex min-h-screen max-w-2xl flex-col justify-end">
      <section
        class="flex max-h-[92vh] flex-col overflow-hidden rounded-t-[32px] bg-white shadow-2xl"
      >
        <div class="shrink-0 px-5 pt-5">
          <div class="mx-auto mb-6 h-2 w-20 rounded-full bg-[#90CAF9]" />

          <h1 class="mb-6 text-2xl font-bold text-[#0D47A1]">
            สกุลเงินหลัก
          </h1>
        </div>

        <div class="min-h-0 flex-1 overflow-y-auto px-5 pb-5">
          <CurrencyOptionList
            v-model="selectedCurrency"
          />

          <div class="mt-5 rounded-2xl bg-[#FFF3E0] p-4 text-sm leading-6 text-[#9A6700]">
            เปลี่ยนสกุลเงินแล้ว รายการเดิมจะไม่ถูกแปลงค่า
            ระบบเปลี่ยนแค่สัญลักษณ์ที่แสดง
          </div>
        </div>

        <div class="shrink-0">
          <CurrencySettingActions
            @cancel="handleCancel"
            @confirm="handleConfirm"
          />
        </div>
      </section>
    </div>
  </div>
</template>