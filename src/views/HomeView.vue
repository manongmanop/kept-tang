<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

import MainLayout from '../components/layout/MainLayout.vue'
import HomeHeader from '../components/sections/home/HomeHeader.vue'
import PeriodFilterTabs from '../components/sections/home/PeriodFilterTabs.vue'
import BalanceSummaryCard from '../components/sections/home/BalanceSummaryCard.vue'
import QuickActionButtons from '../components/sections/home/QuickActionButtons.vue'
import IncomeExpenseChartCard from '../components/sections/home/IncomeExpenseChartCard.vue'
import ExpenseBreakdownCard from '../components/sections/home/ExpenseBreakdownCard.vue'
import MonthlyBudgetCard from '../components/sections/home/MonthlyBudgetCard.vue'
import RecentTransactionsCard from '../components/sections/home/RecentTransactionsCard.vue'
import BottomNavBar from '../components/sections/home/BottomNavBar.vue'
import FinancialInsight from '../components/sections/home/FinancialInsight.vue'
import AccountSwitcherSheet from '../components/sections/home/AccountSwitcherSheet.vue'
import AddActionMenu from '../components/sections/common/AddActionMenu.vue'
// Navigation State (Mock)
const router = useRouter()

const isAddMenuOpen = ref(false)
function handleAdd() {
  isAddMenuOpen.value = !isAddMenuOpen.value
}

function handleAddAction(action) {
  switch (action) {
    case 'scan':
      router.push({ name: 'scan-slip' })
      break

    case 'voice':
      router.push({ name: 'voice-record' })
      break

    case 'manual':
      router.push({ name: 'transaction-add' })
      break
  }
}

const navItems = [
  { key: 'home', label: 'หน้าหลัก' },
  { key: 'transactions', label: 'รายการ' },
  { key: 'budget', label: 'งบ' },
  { key: 'reports', label: 'รายงาน' },
]
const activeTab = ref('home')

// Account Switcher State
const showAccountSwitcher = ref(false)
const selectedAccountId = ref('all')

const accounts = ref([
  {
    id: 'all',
    name: 'ทุกบัญชี',
    subtitle: 'ยอดรวมทุกบัญชีที่ใช้งาน',
    balance: 84250,
    color: '#0D47A1',
  },
  {
    id: 'kbank',
    name: 'กสิกรไทย · ออมทรัพย์',
    subtitle: '•••• 4821',
    balance: 52300,
    color: '#2196F3',
  },
  {
    id: 'scb',
    name: 'ไทยพาณิชย์ · ออมทรัพย์',
    subtitle: '•••• 7730',
    balance: 21950,
    color: '#90CAF9',
  },
  {
    id: 'ktb',
    name: 'กรุงไทย · กระแสรายวัน',
    subtitle: '•••• 1196',
    balance: 7500,
    color: '#7E57C2',
  },
  {
    id: 'cash',
    name: 'เงินสดในมือ',
    subtitle: 'ไม่ผูกธนาคาร',
    balance: 2500,
    color: '#B0BEC5',
  },
])

const selectedAccount = computed(
  () =>
    accounts.value.find((acc) => acc.id === selectedAccountId.value) ||
    accounts.value[0]
)

const selectedAccountLabel = computed(() => {
  if (selectedAccount.value.id === 'all') {
    return `ทุกบัญชี (${accounts.value.length - 1})`
  }
  return selectedAccount.value.name
})

function handleSelectAccount(accountId) {
  selectedAccountId.value = accountId
  showAccountSwitcher.value = false
}

// Profile Mock Data
const userProfile = ref({
  dateLabel: '3 ธ.ค. 2569',
  userName: 'นุ่น',
  avatarInitial: 'น',
})

// Period Filter State
const periods = [
  { key: 'this-month', label: 'เดือนนี้', hasDropdown: false },
  { key: 'last-month', label: 'เดือนที่แล้ว', hasDropdown: false },
  { key: '3-months', label: '3 เดือน', hasDropdown: false },
  { key: 'custom', label: 'กำหนดเอง', hasDropdown: true },
]
const selectedPeriod = ref('this-month')

// Period-Based Mock Data
const periodDatasets = {
  'this-month': {
    summary: { balance: 84250, income: 45000, expense: 28640 },
    budget: { spent: 28640, limit: 40000, daysLeft: 28 },
    categories: [
      { key: 'food', label: 'อาหาร', percent: 38, color: '#0D47A1' },
      { key: 'travel', label: 'เดินทาง', percent: 18, color: '#2196F3' },
      { key: 'shopping', label: 'ช้อปปิ้ง', percent: 16, color: '#90CAF9' },
      { key: 'bills', label: 'บิล', percent: 20, color: '#F57C00' },
      { key: 'other', label: 'อื่น ๆ', percent: 8, color: '#B0BEC5' },
    ],
  },
  'last-month': {
    summary: { balance: 67890, income: 45000, expense: 31200 },
    budget: { spent: 31200, limit: 40000, daysLeft: 0 },
    categories: [
      { key: 'food', label: 'อาหาร', percent: 35, color: '#0D47A1' },
      { key: 'travel', label: 'เดินทาง', percent: 20, color: '#2196F3' },
      { key: 'shopping', label: 'ช้อปปิ้ง', percent: 19, color: '#90CAF9' },
      { key: 'bills', label: 'บิล', percent: 18, color: '#F57C00' },
      { key: 'other', label: 'อื่น ๆ', percent: 8, color: '#B0BEC5' },
    ],
  },
  '3-months': {
    summary: { balance: 84250, income: 132000, expense: 86400 },
    budget: { spent: 28640, limit: 40000, daysLeft: 28 },
    categories: [
      { key: 'food', label: 'อาหาร', percent: 40, color: '#0D47A1' },
      { key: 'travel', label: 'เดินทาง', percent: 16, color: '#2196F3' },
      { key: 'shopping', label: 'ช้อปปิ้ง', percent: 15, color: '#90CAF9' },
      { key: 'bills', label: 'บิล', percent: 21, color: '#F57C00' },
      { key: 'other', label: 'อื่น ๆ', percent: 8, color: '#B0BEC5' },
    ],
  },
  custom: {
    summary: { balance: 84250, income: 22500, expense: 14200 },
    budget: { spent: 14200, limit: 40000, daysLeft: 28 },
    categories: [
      { key: 'food', label: 'อาหาร', percent: 42, color: '#0D47A1' },
      { key: 'travel', label: 'เดินทาง', percent: 15, color: '#2196F3' },
      { key: 'shopping', label: 'ช้อปปิ้ง', percent: 14, color: '#90CAF9' },
      { key: 'bills', label: 'บิล', percent: 21, color: '#F57C00' },
      { key: 'other', label: 'อื่น ๆ', percent: 8, color: '#B0BEC5' },
    ],
  },
}

const currentDataset = computed(() => {
  return periodDatasets[selectedPeriod.value] ?? periodDatasets['this-month']
})

const quickActions = [
  { key: 'scan', label: 'สแกนสลิป' },
  { key: 'voice', label: 'พูดบันทึก' },
  { key: 'manual', label: 'พิมพ์เอง' },
]

const monthlyChartItems = ref([
  { label: 'ก.ค.', income: 42000, expense: 28000 },
  { label: 'ส.ค.', income: 46000, expense: 31000 },
  { label: 'ก.ย.', income: 39000, expense: 27000 },
  { label: 'ต.ค.', income: 48000, expense: 34000 },
  { label: 'พ.ย.', income: 41000, expense: 25000 },
  { label: 'ธ.ค.', income: 45000, expense: 28640 },
])

const recentTransactions = ref([
  {
    id: 1,
    title: 'ข้าวมันไก่ ร้านป้าแดง',
    timeLabel: 'วันนี้ 12:14',
    method: 'เงินสด',
    amount: 65,
    type: 'expense',
  },
  {
    id: 2,
    title: 'กาแฟ',
    timeLabel: 'วันนี้ 08:40',
    method: 'E-Wallet',
    amount: 85,
    type: 'expense',
  },
  {
    id: 3,
    title: 'เงินเดือน',
    timeLabel: '1 ธ.ค.',
    method: 'โอนเงิน',
    amount: 45000,
    type: 'income',
  },
])

// Mock Feedback Toast
const feedbackMessage = ref('')
let feedbackTimeout = null

function showFeedback(message) {
  feedbackMessage.value = message
  clearTimeout(feedbackTimeout)
  feedbackTimeout = setTimeout(() => {
    feedbackMessage.value = ''
  }, 2500)
}

function handlePeriodChange(periodKey) {
  selectedPeriod.value = periodKey
  if (periodKey === 'custom') {
    showFeedback('ตัวเลือกช่วงเวลากำหนดเอง (กำลังแสดงข้อมูลตัวอย่าง Frontend)')
  }
}

function handleQuickAction(action) {
  const key = action?.key ?? action
  if (key === 'voice') {
    router.push({ name: 'voice-record' })
    return
  }
  if (key === 'scan') {
    router.push({ name: 'scan-slip' })
    return
  }
  if (key === 'manual') {
    router.push({ name: 'transaction-add' })
    return
  }
  showFeedback(`กำลังเปิดฟีเจอร์ "${action.label}" (โหมดทดสอบ Frontend)`)
}

function handleAddTransaction() {
  router.push({ name: 'transaction-add' })
}

function handleTabChange(tabKey) {
  if (router.hasRoute(tabKey)) {
    router.push({ name: tabKey })
    return
  }

  const selected = navItems.find(item => item.key === tabKey)

  if (selected) {
    showFeedback(`เมนู "${selected.label}" (กำลังพัฒนา)`)
  }
}

onUnmounted(() => {
  clearTimeout(feedbackTimeout)
})
</script>

<template>
  <MainLayout
    :nav-items="navItems"
    :active-tab="activeTab"
    @change-tab="handleTabChange"
    @add="handleAddTransaction"
  >
    <div class="space-y-4 lg:space-y-5">
      <!-- Header -->
      <HomeHeader
        :date-label="userProfile.dateLabel"
        :user-name="userProfile.userName"
        :avatar-initial="userProfile.avatarInitial"
        @open-settings="router.push({ name: 'setting' })"
      />

      <!-- Period Filter Tabs -->
      <PeriodFilterTabs
        :periods="periods"
        :model-value="selectedPeriod"
        @update:model-value="handlePeriodChange"
      />

      <!-- Mock Feedback Banner -->
      <div
        v-if="feedbackMessage"
        role="status"
        class="rounded-xl border border-border bg-white px-4 py-2.5
               text-xs font-semibold text-primary shadow-xs sm:text-sm"
      >
        {{ feedbackMessage }}
      </div>

      <!-- Main Responsive Grid -->
      <div class="space-y-4 lg:grid lg:grid-cols-12 lg:items-start lg:gap-5 lg:space-y-0">
        <!-- Left / Primary Column -->
        <div class="space-y-4 lg:col-span-6">
          <BalanceSummaryCard
            :balance="selectedAccountId === 'all' ? currentDataset.summary.balance : selectedAccount.balance"
            :income="currentDataset.summary.income"
            :expense="currentDataset.summary.expense"
            :account-label="selectedAccountLabel"
            @open-account-switcher="showAccountSwitcher = true"
          />

          <QuickActionButtons
            :actions="quickActions"
            @select="handleQuickAction"
          />

          <IncomeExpenseChartCard :items="monthlyChartItems" />
        </div>

        <!-- Right / Secondary Column -->
        <div class="space-y-4 lg:col-span-6">
          <ExpenseBreakdownCard
            :total-expense="currentDataset.summary.expense"
            :categories="currentDataset.categories"
          />

          <MonthlyBudgetCard
            :spent="currentDataset.budget.spent"
            :limit="currentDataset.budget.limit"
            :days-left="currentDataset.budget.daysLeft"
          />
           <FinancialInsight />
          <RecentTransactionsCard :transactions="recentTransactions" />
        </div>
      </div>
    </div>

    <template #bottom-nav>
      <BottomNavBar
        :nav-items="navItems"
        :active-tab="activeTab"
        :add-menu-open="isAddMenuOpen"
        @change-tab="handleTabChange"
        @add="handleAdd"
      />
    </template>

    <!-- Add Action Menu -->
    <AddActionMenu
      v-model="isAddMenuOpen"
      @select="handleAddAction"
    />

    <AccountSwitcherSheet
      :show="showAccountSwitcher"
      :accounts="accounts"
      :selected-account-id="selectedAccountId"
      @close="showAccountSwitcher = false"
      @select="handleSelectAccount"
      @add-account="showAccountSwitcher = false; router.push('/accounts/add')"
      @manage-accounts="showAccountSwitcher = false; router.push('/accounts')"
    />
  </MainLayout>
</template>
