<script setup>
import { computed } from 'vue'

const props = defineProps({
  amount: {
    type: String,
    required: true,
  },
  fromAccount: {
    type: String,
    required: true,
  },
  toAccount: {
    type: String,
    required: true,
  },
  dateLabel: {
    type: String,
    required: true,
  },
  timeLabel: {
    type: String,
    required: true,
  },
})

const emit = defineEmits([
  'update:amount',
  'update:fromAccount',
  'update:toAccount',
  'swap-accounts',
  'open-date-picker',
])

const accounts = [
  { name: 'กสิกรไทย ••4821', balance: 52300, color: '#2196F3' },
  { name: 'ไทยพาณิชย์ ••7730', balance: 21950, color: '#90CAF9' },
  { name: 'เงินสดในมือ', balance: 10000, color: '#B0BEC5' },
]

const fromAccObj = computed(
  () => accounts.find((a) => a.name === props.fromAccount) || accounts[0]
)
const toAccObj = computed(
  () => accounts.find((a) => a.name === props.toAccount) || accounts[1]
)

const numericAmount = computed(() => Number(String(props.amount).replace(/,/g, '')) || 0)
const isAmountOver = computed(() => numericAmount.value > fromAccObj.value.balance)
const isSameAccount = computed(() => props.fromAccount === props.toAccount)
const deficit = computed(() => numericAmount.value - fromAccObj.value.balance)
</script>

<template>
  <div class="flex flex-col gap-3.5">
    <!-- Amount -->
    <div class="flex flex-col gap-1.5">
      <label class="text-[13px] font-bold text-[#0D47A1]">
        จำนวนเงินที่โอนย้าย
      </label>
      <div
        class="bg-white rounded-[16px] h-[76px] flex items-center justify-center px-4 border"
        :class="isAmountOver ? 'border-[#C62828]' : 'border-[#90CAF9]'"
      >
        <span class="text-[30px] font-bold text-[#0D47A1] mr-1.5">฿</span>
        <input
          type="text"
          inputmode="decimal"
          :value="amount"
          placeholder="0.00"
          class="w-44 text-center text-[30px] font-bold text-[#0D47A1] bg-transparent focus:outline-none"
          @input="$emit('update:amount', $event.target.value)"
        />
      </div>
      <span v-if="isAmountOver" class="text-[12px] text-[#C62828]">
        ยอดเกินเงินในบัญชี ฿{{ fromAccObj.balance.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
        (ขาด ฿{{ deficit.toLocaleString('en-US', { minimumFractionDigits: 2 }) }})
      </span>
    </div>

    <!-- From Account -->
    <div class="flex flex-col gap-1.5">
      <label class="text-[13px] font-bold text-[#0D47A1]">จากบัญชี</label>
      <div
        class="bg-white border border-[#90CAF9] rounded-[14px] p-3 flex items-center gap-3"
      >
        <div
          class="w-9 h-9 rounded-[10px] shrink-0"
          :style="{ backgroundColor: fromAccObj.color }"
        />
        <div class="flex-1 min-w-0">
          <select
            :value="fromAccount"
            class="w-full text-[14px] font-bold text-[#0D47A1] bg-transparent focus:outline-none cursor-pointer"
            @change="$emit('update:fromAccount', $event.target.value)"
          >
            <option v-for="acc in accounts" :key="acc.name" :value="acc.name">
              {{ acc.name }}
            </option>
          </select>
          <div class="text-[12px] text-[#546E7A]">
            คงเหลือ ฿{{ fromAccObj.balance.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
          </div>
        </div>
      </div>
    </div>

    <!-- Swap Button -->
    <div class="flex justify-center -my-1">
      <button
        type="button"
        class="w-10 h-10 rounded-full bg-white border border-[#90CAF9] text-[#0D47A1] font-bold flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
        @click="$emit('swap-accounts')"
      >
        ⇅
      </button>
    </div>

    <!-- To Account -->
    <div class="flex flex-col gap-1.5">
      <label class="text-[13px] font-bold text-[#0D47A1]">ไปยังบัญชี</label>
      <div
        class="bg-white rounded-[14px] p-3 flex items-center gap-3 border"
        :class="isSameAccount ? 'border-[#C62828]' : 'border-[#90CAF9]'"
      >
        <div
          class="w-9 h-9 rounded-[10px] shrink-0"
          :style="{ backgroundColor: toAccObj.color }"
        />
        <div class="flex-1 min-w-0">
          <select
            :value="toAccount"
            class="w-full text-[14px] font-bold text-[#0D47A1] bg-transparent focus:outline-none cursor-pointer"
            @change="$emit('update:toAccount', $event.target.value)"
          >
            <option v-for="acc in accounts" :key="acc.name" :value="acc.name">
              {{ acc.name }}
            </option>
          </select>
          <div class="text-[12px] text-[#546E7A]">
            คงเหลือ ฿{{ toAccObj.balance.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
          </div>
        </div>
      </div>
      <span v-if="isSameAccount" class="text-[12px] text-[#C62828]">
        เลือกบัญชีปลายทางที่ต่างจากบัญชีต้นทาง
      </span>
    </div>

    <!-- Date & Time -->
    <div class="grid grid-cols-2 gap-3">
      <div class="flex flex-col gap-1.5">
        <label class="text-[13px] font-bold text-[#0D47A1]">วันที่</label>
        <button
          type="button"
          class="h-11 px-3 rounded-[12px] border border-[#90CAF9] bg-white text-left text-[14px] text-[#0D47A1] cursor-pointer"
          @click="$emit('open-date-picker')"
        >
          {{ dateLabel }}
        </button>
      </div>
      <div class="flex flex-col gap-1.5">
        <label class="text-[13px] font-bold text-[#0D47A1]">เวลา</label>
        <button
          type="button"
          class="h-11 px-3 rounded-[12px] border border-[#90CAF9] bg-white text-left text-[14px] text-[#0D47A1] cursor-pointer"
          @click="$emit('open-date-picker')"
        >
          {{ timeLabel }} น.
        </button>
      </div>
    </div>

    <!-- Summary / Error Hint -->
    <div
      v-if="isAmountOver || isSameAccount"
      class="text-[12px] text-[#546E7A]"
    >
      แก้ไขข้อผิดพลาดทั้งหมดก่อน จึงจะบันทึกได้
    </div>
    <div
      v-else
      class="bg-white border border-[#D3E6F8] rounded-[14px] p-3.5 text-[13px] leading-relaxed"
    >
      <div class="font-bold text-[#0D47A1]">หลังโอนย้าย</div>
      <div class="text-[#0D47A1] font-semibold">
        {{ fromAccObj.name.split(' ')[0] }}
        ฿{{ (fromAccObj.balance - numericAmount).toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
        ·
        {{ toAccObj.name.split(' ')[0] }}
        ฿{{ (toAccObj.balance + numericAmount).toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
      </div>
      <div class="text-[#546E7A]">
        ยอดรวมทุกบัญชียังเป็น ฿84,250.00 และไม่นับเป็นรายรับหรือรายจ่าย
      </div>
    </div>
  </div>
</template>
