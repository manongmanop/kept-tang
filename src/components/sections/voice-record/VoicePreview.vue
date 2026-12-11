
<script setup>
const props = defineProps({
  transcript: {
    type: String,
    default: '',
  },
  modelValue: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits([
  'update:modelValue',
  'rescan',
  'cancel',
  'save',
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
  'เงินสด',
  'โอนเงิน',
  'E-Wallet',
  'บัตรเครดิต',
]

function updateField(field, value) {
  emit('update:modelValue', {
    ...props.modelValue,
    [field]: value,
  })
}

function handleSave() {
  const data = props.modelValue
  const amount = Number(data.amount)

  if (
    !data.title?.trim() ||
    !Number.isFinite(amount) ||
    amount <= 0 ||
    !data.category ||
    !data.method ||
    !data.date ||
    !['income', 'expense'].includes(data.type)
  ) {
    alert('กรุณาตรวจสอบข้อมูลให้ครบถ้วน')
    return
  }

  emit('save', {
    ...data,
    title: data.title.trim(),
    amount,
  })
}
</script>

<template>
  <div class="min-h-screen bg-[#E3F2FD] px-4 pb-28 pt-6 sm:px-6">

    <!-- Header -->
    <header class="mb-8 flex items-center justify-between gap-3">
      <div class="flex items-center gap-3">
        <button
          type="button"
          @click="$emit('cancel')"
          class="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#90CAF9] bg-white text-3xl font-bold text-[#0D47A1]"
        >
          ‹
        </button>

        <h1 class="text-xl font-bold text-[#0D47A1] sm:text-2xl">
          ตรวจสอบรายการ
        </h1>
      </div>

      <span class="shrink-0 rounded-full bg-white px-3 py-2 text-xs font-bold text-amber-700">
        ยังไม่ได้บันทึก
      </span>
    </header>

    <!-- Transcript Card -->
    <section class="mb-6 rounded-3xl border border-[#DCEAF5] bg-white p-6 shadow-sm">
      <p class="mb-3 text-sm text-slate-500">
        ข้อความที่ได้ยิน
      </p>

      <p class="text-xl font-bold leading-relaxed text-[#0D47A1]">
        “{{ transcript }}”
      </p>

      <button
        type="button"
        @click="$emit('rescan')"
        class="mt-5 rounded-2xl border border-[#90CAF9] px-5 py-3 font-bold text-[#0D47A1] hover:bg-blue-50"
      >
        อัดเสียงใหม่
      </button>
    </section>

    <!-- Parsed Data -->
    <section class="space-y-5 rounded-3xl border border-[#DCEAF5] bg-white p-6 shadow-sm">
      <h2 class="text-lg font-bold text-[#0D47A1]">
        ระบบเข้าใจว่า
      </h2>

      <div class="grid grid-cols-2 gap-3">
        <div class="space-y-2">
          <label class="text-sm font-semibold text-[#0D47A1]">
            ประเภท
          </label>

          <select
            :value="modelValue.type"
            @change="updateField('type', $event.target.value)"
            class="w-full rounded-2xl border border-[#90CAF9] bg-white px-3 py-4 text-base text-[#0D47A1] outline-none focus:border-[#2196F3]"
          >
            <option value="expense">รายจ่าย</option>
            <option value="income">รายรับ</option>
          </select>
        </div>

        <div class="space-y-2">
          <label class="text-sm font-semibold text-[#0D47A1]">
            จำนวนเงิน (฿)
          </label>

          <input
            type="number"
            min="0.01"
            step="0.01"
            :value="modelValue.amount"
            @input="updateField('amount', $event.target.value)"
            class="w-full min-w-0 rounded-2xl border border-[#90CAF9] px-3 py-4 text-base text-[#0D47A1] outline-none focus:border-[#2196F3]"
          />
        </div>
      </div>

      <div class="space-y-2">
        <label class="text-sm font-semibold text-[#0D47A1]">
          ชื่อรายการ
        </label>

        <input
          type="text"
          :value="modelValue.title"
          @input="updateField('title', $event.target.value)"
          class="w-full rounded-2xl border border-[#90CAF9] px-4 py-4 text-base text-[#0D47A1] outline-none focus:border-[#2196F3]"
        />
      </div>

      <div class="space-y-2">
        <label class="text-sm font-semibold text-[#0D47A1]">
          หมวดหมู่
        </label>

        <select
          :value="modelValue.category"
          @change="updateField('category', $event.target.value)"
          class="w-full rounded-2xl border border-[#90CAF9] bg-white px-4 py-4 text-base text-[#0D47A1] outline-none focus:border-[#2196F3]"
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

      <div class="grid grid-cols-2 gap-3">
        <div class="space-y-2">
          <label class="text-sm font-semibold text-[#0D47A1]">
            วันที่
          </label>

          <input
            type="date"
            :value="modelValue.date"
            @input="updateField('date', $event.target.value)"
            class="w-full min-w-0 rounded-2xl border border-[#90CAF9] px-2 py-4 text-base text-[#0D47A1] outline-none focus:border-[#2196F3]"
          />
        </div>

        <div class="space-y-2">
          <label class="text-sm font-semibold text-[#0D47A1]">
            ชำระด้วย
          </label>

          <select
            :value="modelValue.method"
            @change="updateField('method', $event.target.value)"
            class="w-full min-w-0 rounded-2xl border border-[#90CAF9] bg-white px-2 py-4 text-base text-[#0D47A1] outline-none focus:border-[#2196F3]"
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
      </div>
    </section>

    <!-- Bottom Actions -->
    <div class="fixed inset-x-0 bottom-0 flex gap-3 border-t border-[#DCEAF5] bg-white p-4">
      <button
        type="button"
        @click="$emit('cancel')"
        class="flex-1 rounded-2xl border border-[#90CAF9] py-4 font-bold text-[#0D47A1]"
      >
        ยกเลิก
      </button>

      <button
        type="button"
        @click="handleSave"
        class="flex-[1.6] rounded-2xl bg-[#164DA5] py-4 font-bold text-white hover:bg-[#0D47A1]"
      >
        ยืนยันและบันทึก
      </button>
    </div>

  </div>
</template>
