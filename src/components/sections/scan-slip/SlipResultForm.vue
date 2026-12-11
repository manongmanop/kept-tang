
<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  modelValue: {
    type: Object,
    required: true,
  },
  imageUrl: {
    type: String,
    default: '',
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

const errors = ref({})

const formattedAmount = computed(() => {
  const amount = Number(props.modelValue.amount)

  if (!Number.isFinite(amount)) return '0.00'

  return amount.toLocaleString('th-TH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
})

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
  const newErrors = {}
  const amount = Number(props.modelValue.amount)

  // ตรวจสอบจำนวนเงิน
  if (
    props.modelValue.amount === '' ||
    !Number.isFinite(amount) ||
    amount <= 0
  ) {
    newErrors.amount = 'กรุณากรอกจำนวนเงินให้ถูกต้อง'
  }

  // ตรวจสอบรายละเอียด
  if (!props.modelValue.title?.trim()) {
    newErrors.title = 'กรุณากรอกรายละเอียดรายการ'
  }

  // ตรวจสอบประเภท
  if (!['income', 'expense'].includes(props.modelValue.type)) {
    newErrors.type = 'กรุณาเลือกประเภทรายการ'
  }

  // ตรวจสอบหมวดหมู่
  if (!props.modelValue.category?.trim()) {
    newErrors.category = 'กรุณาเลือกหมวดหมู่'
  }

  // ตรวจสอบวันที่
  const date = props.modelValue.date
  const validDate =
    /^\d{4}-\d{2}-\d{2}$/.test(date || '') &&
    !Number.isNaN(new Date(`${date}T00:00:00`).getTime()) &&
    new Date(`${date}T00:00:00`).toISOString().slice(0, 10) === date

  if (!validDate) {
    newErrors.date = 'กรุณาเลือกวันที่ให้ถูกต้อง'
  }

  // ตรวจสอบเวลา
  const time = props.modelValue.time

  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time || '')) {
    newErrors.time = 'กรุณาเลือกเวลาให้ถูกต้อง'
  }

  // ตรวจสอบช่องทางการชำระเงิน
  if (!props.modelValue.method?.trim()) {
    newErrors.method = 'กรุณาเลือกช่องทางการชำระเงิน'
  }

  errors.value = newErrors

  return Object.keys(newErrors).length === 0
}

// ตรวจสอบวันที่
const date = props.modelValue.date

const validDate =
  /^\d{4}-\d{2}-\d{2}$/.test(date || '') &&
  !Number.isNaN(new Date(`${date}T00:00:00`).getTime()) &&
  new Date(`${date}T00:00:00`).toISOString().slice(0, 10) === date

if (!validDate) {
  newErrors.date = 'กรุณาเลือกวันที่ให้ถูกต้อง'
}

// ตรวจสอบเวลา
const time = props.modelValue.time

if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time || '')) {
  newErrors.time = 'กรุณาเลือกเวลาให้ถูกต้อง'
}
function handleSave() {
  if (!validateForm()) return

  emit('save', { ...props.modelValue })
}
</script>

<template>
  <div class="space-y-6 pb-4">

    <!-- Header -->
    <div>
      <div class="flex items-center gap-2">
        <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E3F2FD] text-lg">
          ✓
        </span>

        <div>
          <h2 class="text-lg font-bold text-[#0D47A1]">
            ตรวจสอบข้อมูลรายการ
          </h2>
          <p class="text-xs text-slate-500">
            ตรวจสอบและแก้ไขข้อมูลก่อนบันทึก
          </p>
        </div>
      </div>
    </div>

    <!-- OCR Notice -->
    <div class="flex gap-3 rounded-xl border border-[#BBDEFB] bg-[#E3F2FD] p-4">
      <span class="text-lg text-[#2196F3]">ⓘ</span>

      <div class="space-y-1">
        <p class="text-sm font-semibold text-[#0D47A1]">
          กรุณาตรวจสอบข้อมูลจากสลิป
        </p>

        <p class="text-xs leading-5 text-slate-600">
          ระบบอ่านข้อความจากภาพโดยอัตโนมัติ
          ข้อมูลบางรายการอาจไม่ถูกต้อง
          คุณสามารถแก้ไขข้อมูลได้ก่อนบันทึก
        </p>
      </div>
    </div>

    <!-- Slip Image -->
    <div
      v-if="imageUrl"
      class="overflow-hidden rounded-2xl border border-[#DCEAF5] bg-slate-50"
    >
      <div class="flex items-center justify-between px-4 py-3">
        <p class="text-sm font-semibold text-slate-700">
          ภาพสลิปต้นฉบับ
        </p>

        <span class="text-xs text-slate-400">
          ใช้ตรวจสอบข้อมูล
        </span>
      </div>

      <div class="flex justify-center px-4 pb-4">
        <img
          :src="imageUrl"
          alt="ภาพสลิปต้นฉบับ"
          class="max-h-52 max-w-full rounded-lg object-contain"
        />
      </div>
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
            ? 'border-red-300 bg-red-50 text-red-600'
            : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'"
        >
          รายจ่าย
        </button>

        <button
          type="button"
          @click="updateField('type', 'income')"
          class="rounded-xl border py-3 text-sm font-semibold transition"
          :class="modelValue.type === 'income'
            ? 'border-green-300 bg-green-50 text-green-600'
            : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'"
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
        <span class="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold text-[#2196F3]">
          ฿
        </span>

        <input
          type="number"
          min="0.01"
          step="0.01"
          :value="modelValue.amount"
          @input="updateField('amount', $event.target.value)"
          :class="[
            'w-full rounded-xl border bg-white py-3 pl-10 pr-4 text-lg font-bold text-[#0D47A1] outline-none focus:ring-2 focus:ring-[#2196F3]/10',
            errors.amount
              ? 'border-red-400 focus:border-red-400'
              : 'border-[#DCEAF5] focus:border-[#2196F3]'
          ]"
          placeholder="0.00"
        />
      </div>

      <p v-if="errors.amount" class="text-xs text-red-500">
        {{ errors.amount }}
      </p>

      <p v-else class="text-xs text-slate-400">
        ตัวอย่าง: {{ formattedAmount }} บาท
      </p>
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
        :class="[
          'w-full rounded-xl border px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#2196F3]/10',
          errors.title
            ? 'border-red-400'
            : 'border-[#DCEAF5] focus:border-[#2196F3]'
        ]"
        placeholder="เช่น ซื้ออาหาร, โอนเงินให้..."
      />

      <p v-if="errors.title" class="text-xs text-red-500">
        {{ errors.title }}
      </p>
    </div>

    <!-- Category -->
    <div class="space-y-2">
      <label class="text-sm font-semibold text-slate-700">
        หมวดหมู่
      </label>

      <select
        :value="modelValue.category"
        @change="updateField('category', $event.target.value)"
        :class="[
          'w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none focus:border-[#2196F3]',
          errors.category ? 'border-red-400' : 'border-[#DCEAF5]'
        ]"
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

      <p v-if="errors.category" class="text-xs text-red-500">
        {{ errors.category }}
      </p>
    </div>

    <!-- Date & Time -->
    <div class="grid grid-cols-2 gap-3">
      <div class="min-w-0 space-y-2">
        <label class="text-sm font-semibold text-slate-700">
          วันที่
        </label>

        <input
          type="date"
          :value="modelValue.date"
          @input="updateField('date', $event.target.value)"
          :class="[
            'w-full min-w-0 rounded-xl border px-2 py-3 text-sm outline-none focus:border-[#2196F3]',
            errors.date ? 'border-red-400' : 'border-[#DCEAF5]'
          ]"
        />

        <p v-if="errors.date" class="text-xs text-red-500">
          {{ errors.date }}
        </p>
      </div>

      <div class="min-w-0 space-y-2">
        <label class="text-sm font-semibold text-slate-700">
          เวลา
        </label>

        <input
          type="time"
          :value="modelValue.time"
          @input="updateField('time', $event.target.value)"
          :class="[
            'w-full min-w-0 rounded-xl border px-2 py-3 text-sm outline-none focus:border-[#2196F3]',
            errors.time ? 'border-red-400' : 'border-[#DCEAF5]'
          ]"
        />

        <p v-if="errors.time" class="text-xs text-red-500">
          {{ errors.time }}
        </p>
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
        :class="[
          'w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none focus:border-[#2196F3]',
          errors.method ? 'border-red-400' : 'border-[#DCEAF5]'
        ]"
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

      <p v-if="errors.method" class="text-xs text-red-500">
        {{ errors.method }}
      </p>
    </div>

    <!-- Action Buttons -->
    <div class="space-y-3 border-t border-slate-100 pt-5">
      <button
        type="button"
        @click="handleSave"
        class="w-full rounded-xl bg-[#2196F3] py-3.5 text-sm font-bold text-white transition hover:bg-[#1976D2] active:scale-[0.99]"
      >
        ยืนยันและบันทึกรายการ
      </button>

      <button
        type="button"
        @click="emit('rescan')"
        class="w-full rounded-xl border border-[#90CAF9] bg-white py-3 text-sm font-semibold text-[#1976D2] transition hover:bg-[#F5FAFF]"
      >
        สแกนใหม่
      </button>
    </div>

  </div>
</template>
