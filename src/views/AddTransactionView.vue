<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useTransactions } from '../composables/useTransactions'

import AddTransactionHeader from '../components/sections/transactions/add/AddTransactionHeader.vue'
import AddTransactionTypeTabs from '../components/sections/transactions/add/AddTransactionTypeTabs.vue'
import AddTransactionExpenseForm from '../components/sections/transactions/add/AddTransactionExpenseForm.vue'
import AddTransactionIncomeForm from '../components/sections/transactions/add/AddTransactionIncomeForm.vue'
import AddTransactionTransferForm from '../components/sections/transactions/add/AddTransactionTransferForm.vue'
import DatePickerSheet from '../components/sections/transactions/DatePickerSheet.vue'

const router = useRouter()
const { addTransaction } = useTransactions()

const activeType = ref('expense') // 'expense' | 'income' | 'transfer'
const mode = ref('quick') // 'quick' | 'detail'

// Shared Date & Time
const isoDate = ref('2026-12-03')
const dateLabel = ref('3 ธ.ค. 2569')
const timeLabel = ref('12:14')
const showDatePicker = ref(false)

// Expense state
const expenseAmount = ref('65.00')
const expenseTitle = ref('ค่าข้าว')
const expenseCategory = ref('อาหาร')
const expenseMethod = ref('เงินสด')
const expenseAccount = ref('เงินสดในมือ')
const expenseNote = ref('')
const expenseAttachment = ref('receipt_bigc.jpg')

// Income state
const incomeAmount = ref('8,500.00')
const incomeTitle = ref('งานออกแบบโลโก้ ลูกค้า ABC')
const incomeCategory = ref('ฟรีแลนซ์')
const incomeMethod = ref('โอนเงิน')
const incomeAccount = ref('กสิกรไทย ••4821')
const incomePayer = ref('บริษัท เอบีซี จำกัด')
const incomeNote = ref('งวดที่ 1 จาก 2')
const incomeAttachment = ref('slip_abc_0312.jpg')

// Transfer state
const transferAmount = ref('5,000.00')
const transferFromAccount = ref('กสิกรไทย ••4821')
const transferToAccount = ref('ไทยพาณิชย์ ••7730')

const accountBalances = {
  'กสิกรไทย ••4821': 52300,
  'ไทยพาณิชย์ ••7730': 21950,
  'เงินสดในมือ': 10000,
}

const isTransferInvalid = computed(() => {
  if (activeType.value !== 'transfer') return false
  const num = Number(String(transferAmount.value).replace(/,/g, '')) || 0
  const max = accountBalances[transferFromAccount.value] ?? 0
  return num <= 0 || num > max || transferFromAccount.value === transferToAccount.value
})

const submitLabel = computed(() => {
  if (activeType.value === 'income') return 'บันทึกรายรับ'
  if (activeType.value === 'transfer') return 'บันทึกการโอนย้าย'
  return 'บันทึกรายการ'
})

function swapAccounts() {
  const temp = transferFromAccount.value
  transferFromAccount.value = transferToAccount.value
  transferToAccount.value = temp
}

function handleDateConfirm({ date, time, label }) {
  isoDate.value = date
  timeLabel.value = time
  dateLabel.value = label
  showDatePicker.value = false
}

function goBack() {
  router.back()
}

function handleSubmit() {
  if (isTransferInvalid.value) return

  const parseAmount = (val) => Number(String(val).replace(/,/g, '')) || 0
  const month = isoDate.value.slice(0, 7)

  if (activeType.value === 'expense') {
    const amount = parseAmount(expenseAmount.value)
    if (amount <= 0) return
    addTransaction({
      title: expenseTitle.value.trim() || expenseCategory.value,
      amount,
      type: 'expense',
      category: expenseCategory.value,
      method: expenseMethod.value,
      date: isoDate.value,
      time: timeLabel.value,
      dateLabel: dateLabel.value,
      month,
      note: expenseNote.value.trim(),
      source: 'กรอกเอง',
    })
  } else if (activeType.value === 'income') {
    const amount = parseAmount(incomeAmount.value)
    if (amount <= 0) return
    addTransaction({
      title: incomeTitle.value.trim() || incomeCategory.value,
      amount,
      type: 'income',
      category: incomeCategory.value,
      method: incomeMethod.value,
      date: isoDate.value,
      time: timeLabel.value,
      dateLabel: dateLabel.value,
      month,
      note: incomeNote.value.trim(),
      source: 'กรอกเอง',
    })
  } else {
    const amount = parseAmount(transferAmount.value)
    addTransaction({
      title: `โอนย้าย: ${transferFromAccount.value} → ${transferToAccount.value}`,
      amount,
      type: 'transfer',
      category: 'โอนย้าย',
      method: 'โอนเงิน',
      date: isoDate.value,
      time: timeLabel.value,
      dateLabel: dateLabel.value,
      month,
      source: 'กรอกเอง',
    })
  }

  router.push({ name: 'transactions' })
}
</script>

<template>
  <div class="min-h-screen bg-[#E3F2FD] text-[#0D47A1] flex justify-center">
    <div class="w-full max-w-[390px] min-h-screen flex flex-col">
      <AddTransactionHeader
        v-model:mode="mode"
        :show-mode-toggle="activeType !== 'transfer'"
        @back="goBack"
      />

      <main class="flex-1 flex flex-col gap-3.5 px-4 py-2 overflow-y-auto">
        <AddTransactionTypeTabs v-model="activeType" />

        <AddTransactionExpenseForm
          v-if="activeType === 'expense'"
          :mode="mode"
          v-model:amount="expenseAmount"
          v-model:title="expenseTitle"
          v-model:category="expenseCategory"
          v-model:method="expenseMethod"
          v-model:account="expenseAccount"
          v-model:note="expenseNote"
          v-model:attachment="expenseAttachment"
          :date-label="dateLabel"
          :time-label="timeLabel"
          @open-date-picker="showDatePicker = true"
        />

        <AddTransactionIncomeForm
          v-else-if="activeType === 'income'"
          :mode="mode"
          v-model:amount="incomeAmount"
          v-model:title="incomeTitle"
          v-model:category="incomeCategory"
          v-model:method="incomeMethod"
          v-model:account="incomeAccount"
          v-model:payer="incomePayer"
          v-model:note="incomeNote"
          v-model:attachment="incomeAttachment"
          :date-label="dateLabel"
          :time-label="timeLabel"
          @open-date-picker="showDatePicker = true"
        />

        <AddTransactionTransferForm
          v-else
          v-model:amount="transferAmount"
          v-model:from-account="transferFromAccount"
          v-model:to-account="transferToAccount"
          :date-label="dateLabel"
          :time-label="timeLabel"
          @swap-accounts="swapAccounts"
          @open-date-picker="showDatePicker = true"
        />
      </main>

      <footer class="px-4 pt-3 pb-8">
        <button
          type="button"
          class="w-full h-[52px] rounded-[12px] text-white text-[14px] font-semibold transition-colors cursor-pointer"
          :class="
            isTransferInvalid
              ? 'bg-[#8FAAD6] cursor-not-allowed'
              : 'bg-[#0D47A1]'
          "
          :disabled="isTransferInvalid"
          @click="handleSubmit"
        >
          {{ submitLabel }}
        </button>
      </footer>
    </div>

    <DatePickerSheet
      :show="showDatePicker"
      :model-value="isoDate"
      :time-value="timeLabel"
      @close="showDatePicker = false"
      @confirm="handleDateConfirm"
    />
  </div>
</template>
