<script setup>
defineProps({
  isEdit: {
    type: Boolean,
    default: false,
  },
  accountType: {
    type: String,
    default: 'bank',
  },
  bank: {
    type: String,
    default: 'ธนาคารไทยพาณิชย์',
  },
  name: {
    type: String,
    default: '',
  },
  last4: {
    type: String,
    default: '',
  },
  balance: {
    type: String,
    default: '',
  },
  color: {
    type: String,
    default: '#90CAF9',
  },
})

defineEmits([
  'update:accountType',
  'update:bank',
  'update:name',
  'update:last4',
  'update:balance',
  'update:color',
])

const accountTypes = [
  { key: 'bank', label: 'บัญชีธนาคาร' },
  { key: 'credit', label: 'บัตรเครดิต' },
  { key: 'ewallet', label: 'E-Wallet' },
  { key: 'cash', label: 'เงินสด' },
]

const banks = [
  'ธนาคารไทยพาณิชย์',
  'ธนาคารกสิกรไทย',
  'ธนาคารกรุงไทย',
  'ธนาคารกรุงเทพ',
  'ธนาคารทหารไทยธนชาต',
]

const colors = ['#90CAF9', '#2196F3', '#7E57C2', '#26A69A', '#F28C28']
</script>

<template>
  <section
    class="bg-white border border-[#D3E6F8] rounded-[20px] p-4 shadow-[0_1px_3px_0_rgba(13,71,161,0.08)] flex flex-col gap-4"
  >
    <!-- Account Type -->
    <div v-if="!isEdit" class="flex flex-col gap-2">
      <label class="text-[13px] font-bold text-[#0D47A1]">ประเภทบัญชี</label>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="t in accountTypes"
          :key="t.key"
          type="button"
          class="px-4 py-2 rounded-full text-[13px] font-semibold transition-colors cursor-pointer"
          :class="
            accountType === t.key
              ? 'bg-[#0D47A1] text-white'
              : 'bg-[#E3F2FD] text-[#0D47A1]'
          "
          @click="$emit('update:accountType', t.key)"
        >
          {{ t.label }}
        </button>
      </div>
    </div>

    <div v-else class="flex items-center gap-2.5">
      <span
        class="px-4 py-2 rounded-full bg-[#0D47A1] text-white text-[13px] font-semibold"
      >
        บัญชีธนาคาร
      </span>
      <span class="text-[12px] text-[#546E7A]">เปลี่ยนประเภทไม่ได้</span>
    </div>

    <!-- Bank -->
    <div class="flex flex-col gap-1.5">
      <label class="text-[13px] font-bold text-[#0D47A1]">ธนาคาร</label>
      <select
        :value="bank"
        class="w-full h-11 px-3.5 rounded-[12px] border border-[#90CAF9] bg-white text-[14px] text-[#0D47A1] focus:outline-none"
        @change="$emit('update:bank', $event.target.value)"
      >
        <option v-for="b in banks" :key="b" :value="b">{{ b }}</option>
      </select>
    </div>

    <!-- Account Name -->
    <div class="flex flex-col gap-1.5">
      <label class="text-[13px] font-bold text-[#0D47A1]">
        {{ isEdit ? 'ชื่อบัญชี' : 'ชื่อบัญชี (ตั้งเอง)' }}
      </label>
      <input
        type="text"
        :value="name"
        placeholder="เช่น บัญชีเก็บเงิน"
        class="w-full h-11 px-3.5 rounded-[12px] border border-[#90CAF9] bg-white text-[14px] text-[#0D47A1] focus:outline-none focus:border-[#2196F3]"
        @input="$emit('update:name', $event.target.value)"
      />
    </div>

    <!-- Last 4 & Initial Balance -->
    <div :class="isEdit ? 'grid grid-cols-2 gap-3' : 'flex flex-col gap-4'">
      <div class="flex flex-col gap-1.5">
        <label class="text-[13px] font-bold text-[#0D47A1]">
          {{ isEdit ? 'เลข 4 ตัวท้าย' : 'เลขบัญชี 4 ตัวท้าย' }}
        </label>
        <input
          type="text"
          maxlength="4"
          inputmode="numeric"
          :value="last4"
          placeholder="7730"
          class="w-full h-11 px-3.5 rounded-[12px] border border-[#90CAF9] bg-white text-[14px] text-[#0D47A1] focus:outline-none focus:border-[#2196F3]"
          @input="$emit('update:last4', $event.target.value)"
        />
      </div>

      <div class="flex flex-col gap-1.5">
        <label class="text-[13px] font-bold text-[#0D47A1]">
          ยอดเริ่มต้น (฿)
        </label>
        <input
          type="text"
          inputmode="decimal"
          :value="balance"
          placeholder="0.00"
          class="w-full h-11 px-3.5 rounded-[12px] border border-[#90CAF9] bg-white text-[14px] text-[#0D47A1] focus:outline-none focus:border-[#2196F3]"
          @input="$emit('update:balance', $event.target.value)"
        />
      </div>
    </div>

    <!-- Color Picker -->
    <div class="flex flex-col gap-2">
      <label class="text-[13px] font-bold text-[#0D47A1]">สีของบัญชี</label>
      <div class="flex items-center gap-3">
        <button
          v-for="c in colors"
          :key="c"
          type="button"
          class="w-10 h-10 rounded-full cursor-pointer transition-transform"
          :class="
            color === c ? 'ring-2 ring-offset-2 ring-[#0D47A1] scale-105' : ''
          "
          :style="{ backgroundColor: c }"
          @click="$emit('update:color', c)"
        />
      </div>
    </div>
  </section>
</template>
