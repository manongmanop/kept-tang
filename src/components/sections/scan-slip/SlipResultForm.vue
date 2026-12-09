
<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits([
  'update:modelValue',
  'save',
  'rescan',
])

const categories = [
  'อาหาร',
  'เดินทาง',
  'ช้อปปิ้ง',
  'บิล',
  'สุขภาพ',
  'เงินเดือน',
  'อื่น ๆ',
]

const methods = [
  'โอนเงิน',
  'เงินสด',
  'E-Wallet',
  'บัตรเครดิต',
]

const formattedAmount = computed(() => {
  return Number(props.modelValue.amount || 0).toLocaleString('th-TH')
})

function updateField(field, value) {
  emit('update:modelValue', {
    ...props.modelValue,
    [field]: value,
  })
}

function handleSave() {
  if (
    !props.modelValue.title?.trim() ||
    !props.modelValue.amount ||
    Number(props.modelValue.amount) <= 0
  ) {
    return
  }

  emit('save', { ...props.modelValue })
}
</script>

<template>
  <div class="space-y-5">

    <!-- Header -->
    <div>
      <h2 class="text-xl font-bold text-[#0D47A1]">
        ตรวจสอบข้อมูลรายการ
      </h2>
      <p class="mt-1 text-sm text-slate-500">
        กรุณาตรวจสอบข้อมูลที่อ่านได้จากสลิปก่อนบันทึก
      </p>
    </div>

    <!-- OCR Notice -->
    <div class="flex gap-3 rounded-xl bg-[#E3F2FD] p-4">
      <span class="text-[#2196F3]">ⓘ</span>
      <p class="text-xs leading-5 text-slate-600">
        ข้อมูลนี้ได้จากการอ่านข้อความในภาพ
        โปรดตรวจสอบความถูกต้องอีกครั้ง
      </p>
    </div>

    <!-- Transaction Type -->
    <div class="space-y-2">
      <label class="text-sm font-semibold text-slate-700">
        ประเภทรายการ
      </label>

      <div class="grid grid-cols-2 gap-3">
        <button
          type="button"
          @click="updateField('type', 'expense')"
          class="rounded-xl border py-3 text-sm font-semibold transition"
          :class="modelValue.type === 'expense'
            ? 'border-[#2196F3] bg-[#E3F2FD] text-[#0D47A1]'
            : 'border-slate-200 text-slate-500'"
        >
          รายจ่าย
        </button>

        <button
          type="button"
          @click="updateField('type', 'income')"
          class="rounded-xl border py-3 text-sm font-semibold transition"
          :class="modelValue.type === 'income'
            ? 'border-[#2196F3] bg-[#E3F2FD] text-[#0D47A1]'
            : 'border-slate-200 text-slate-500'"
        >
          รายรับ
        </button>
      </div>
    </div>

    <!-- Amount -->
    <div class="space-y-2">
      <label class="text-sm font-semibold text-slate-700">
        จำนวนเงิน (บาท)
      </label>

      <div class="relative">
        <span class="absolute left-4 top-1/2 -translate-y-1/2
                     text-lg font-semibold text-[#2196F3]">
          ฿
        </span>

        <input
          type="number"
          min="0.01"
          step="0.01"
          :value="modelValue.amount"
          @input="updateField('amount', $event.target.value)"
          class="w-full rounded-xl border border-[#DCEAF5]
                 bg-white py-3 pl-10 pr-4 text-lg font-bold
                 text-[#0D47A1] outline-none
                 focus:border-[#2196F3] focus:ring-2
                 focus:ring-[#2196F3]/10"
          placeholder="0.00"
        />
      </div>
    </div>

    <!-- Title -->
    <div class="space-y-2">
      <label class="text-sm font-semibold text-slate-700">
        รายละเอียดรายการ
      </label>

      <input
        type="text"
        :value="modelValue.title"
        @input="updateField('title', $event.target.value)"
        class="w-full rounded-xl border border-[#DCEAF5]
               px-4 py-3 text-sm outline-none
               focus:border-[#2196F3]"
        placeholder="เช่น โอนเงินให้..."
      />
    </div>

    <!-- Category -->
    <div class="space-y-2">
      <label class="text-sm font-semibold text-slate-700">
        หมวดหมู่
      </label>

      <select
        :value="modelValue.category"
        @change="updateField('category', $event.target.value)"
        class="w-full rounded-xl border border-[#DCEAF5]
               bg-white px-4 py-3 text-sm outline-none
               focus:border-[#2196F3]"
      >
        <option value="" disabled>เลือกหมวดหมู่</option>
        <option
          v-for="category in categories"
          :key="category"
          :value="category"
        >
          {{ category }}
        </option>
      </select>
    </div>

    <!-- Date & Time -->
    <div class="grid grid-cols-2 gap-3">
      <div class="space-y-2">
        <label class="text-sm font-semibold text-slate-700">
          วันที่
        </label>

        <input
          type="date"
          :value="modelValue.date"
          @input="updateField('date', $event.target.value)"
          class="w-full min-w-0 rounded-xl border border-[#DCEAF5]
                 px-3 py-3 text-sm outline-none
                 focus:border-[#2196F3]"
        />
      </div>

      <div class="space-y-2">
        <label class="text-sm font-semibold text-slate-700">
          เวลา
        </label>

        <input
          type="time"
          :value="modelValue.time"
          @input="updateField('time', $event.target.value)"
          class="w-full min-w-0 rounded-xl border border-[#DCEAF5]
                 px-3 py-3 text-sm outline-none
                 focus:border-[#2196F3]"
        />
      </div>
    </div>

    <!-- Payment Method -->
    <div class="space-y-2">
      <label class="text-sm font-semibold text-slate-700">
        ช่องทางการชำระเงิน
      </label>

      <select
        :value="modelValue.method"
        @change="updateField('method', $event.target.value)"
        class="w-full rounded-xl border border-[#DCEAF5]
               bg-white px-4 py-3 text-sm outline-none
               focus:border-[#2196F3]"
      >
        <option value="" disabled>เลือกช่องทาง</option>
        <option
          v-for="method in methods"
          :key="method"
          :value="method"
        >
          {{ method }}
        </option>
      </select>
    </div>

    <!-- Action Buttons -->
    <div class="space-y-3 pt-2">
      <button
        type="button"
        @click="handleSave"
        :disabled="
          !modelValue.title?.trim() ||
          !modelValue.amount ||
          Number(modelValue.amount) <= 0
        "
        class="w-full rounded-xl bg-[#2196F3] py-3.5
               text-sm font-bold text-white transition
               hover:bg-[#1976D2] disabled:cursor-not-allowed
               disabled:opacity-50"
      >
        ยืนยันและบันทึกรายการ
      </button>

      <button
        type="button"
        @click="emit('rescan')"
        class="w-full rounded-xl border border-[#90CAF9]
               bg-white py-3 text-sm font-semibold
               text-[#1976D2] hover:bg-[#F5FAFF]"
      >
        สแกนใหม่
      </button>
    </div>

  </div>
</template>
