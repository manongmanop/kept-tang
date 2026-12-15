<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import DateFormatOptionList from '../components/sections/setting/date-format/DateFormatOptionList.vue'
import TimeFormatSelector from '../components/sections/setting/date-format/TimeFormatSelector.vue'
import DateFormatActions from '../components/sections/setting/date-format/DateFormatActions.vue'

import { useAppSettings } from '../composables/useAppSettings'

const router = useRouter()

const {
  dateFormat,
  timeFormat,
  setDateFormat,
  setTimeFormat,
} = useAppSettings()

// ค่าชั่วคราวระหว่างเลือก
const selectedDateFormat = ref(dateFormat.value)
const selectedTimeFormat = ref(timeFormat.value)

function handleCancel() {
  router.back()
}

function handleConfirm() {
  setDateFormat(selectedDateFormat.value)
  setTimeFormat(selectedTimeFormat.value)

  router.back()
}
</script>

<template>
  <div class="min-h-screen bg-[#E3F2FD]">
    <div class="mx-auto flex min-h-screen max-w-2xl flex-col justify-end">
      <section
        class="flex max-h-[94vh] flex-col overflow-hidden rounded-t-[32px] bg-white shadow-2xl"
      >
        <div class="shrink-0 px-5 pt-5">
          <div class="mx-auto mb-6 h-2 w-20 rounded-full bg-[#90CAF9]" />

          <h1 class="mb-6 text-2xl font-bold text-[#0D47A1]">
            รูปแบบวันที่
          </h1>
        </div>

        <div class="min-h-0 flex-1 space-y-6 overflow-y-auto px-5 pb-5">
          <DateFormatOptionList
            v-model="selectedDateFormat"
          />

          <TimeFormatSelector
            v-model="selectedTimeFormat"
          />
        </div>

        <div class="shrink-0">
          <DateFormatActions
            @cancel="handleCancel"
            @confirm="handleConfirm"
          />
        </div>
      </section>
    </div>
  </div>
</template>