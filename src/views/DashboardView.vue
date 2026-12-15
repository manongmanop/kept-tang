<script setup>
import { ref, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

import DashboardLayout from '../components/layout/DashboardLayout.vue'
import DashboardHeader from '../components/sections/dashboard/DashboardHeader.vue'
import BalanceSummaryCard from '../components/sections/dashboard/BalanceSummaryCard.vue'
import QuickActionButtons from '../components/sections/dashboard/QuickActionButtons.vue'
import MonthlyBudgetCard from '../components/sections/dashboard/MonthlyBudgetCard.vue'
import RecentTransactionsCard from '../components/sections/dashboard/RecentTransactionsCard.vue'
import DashboardBottomNav from '../components/sections/dashboard/DashboardBottomNav.vue'

// Navigation State (Mock)
const navItems = [
  { key: 'home', label: 'หน้าหลัก' },
  { key: 'transactions', label: 'รายการ' },
  { key: 'budget', label: 'งบ' },
  { key: 'reports', label: 'รายงาน' },
]
const activeTab = ref('home')

// Mock Dashboard Data
const userProfile = ref({
  dateLabel: '3 ธ.ค. 2569',
  userName: 'นุ่น',
  avatarInitial: 'น',
})

const summary = ref({
  balance: 84250,
  income: 45000,
  expense: 28640,
})

const quickActions = [
  { key: 'scan', label: 'สแกนสลิป' },
  { key: 'voice', label: 'พูดบันทึก' },
  { key: 'manual', label: 'พิมพ์เอง' },
]

const monthlyBudget = ref({
  spent: 28640,
  limit: 40000,
  daysLeft: 28,
})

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
  activeTab.value = tabKey
  if (router.hasRoute(tabKey)) {
    router.push({ name: tabKey })
    return
  }
  const selected = navItems.find(item => item.key === tabKey)
  if (selected && tabKey !== 'home') {
    showFeedback(`เลือกเมนู "${selected.label}" (ยังเป็น Mock UI)`)
  }
}

onUnmounted(() => {
  clearTimeout(feedbackTimeout)
})
</script>

<template>
  <DashboardLayout
    :nav-items="navItems"
    :active-tab="activeTab"
    @change-tab="handleTabChange"
    @add="handleAddTransaction"
  >
    <div class="space-y-4 lg:space-y-6">
      <!-- Header -->
      <DashboardHeader
        :date-label="userProfile.dateLabel"
        :user-name="userProfile.userName"
        :avatar-initial="userProfile.avatarInitial"
      />

      <!-- Mock Action Feedback Banner -->
      <div
        v-if="feedbackMessage"
        role="status"
        class="rounded-xl border border-border bg-white px-4 py-2.5
               text-xs font-semibold text-primary shadow-xs sm:text-sm"
      >
        {{ feedbackMessage }}
      </div>

      <!-- Responsive Dashboard Grid -->
      <div class="space-y-4 lg:grid lg:grid-cols-12 lg:items-start lg:gap-6 lg:space-y-0">
        <div class="space-y-4 lg:col-span-6 lg:space-y-5">
          <BalanceSummaryCard
            :balance="summary.balance"
            :income="summary.income"
            :expense="summary.expense"
          />

          <QuickActionButtons
            :actions="quickActions"
            @select="handleQuickAction"
          />

          <MonthlyBudgetCard
            :spent="monthlyBudget.spent"
            :limit="monthlyBudget.limit"
            :days-left="monthlyBudget.daysLeft"
          />
        </div>

        <div class="lg:col-span-6">
          <RecentTransactionsCard :transactions="recentTransactions" />
        </div>
      </div>
    </div>

    <template #bottom-nav>
      <DashboardBottomNav
        :nav-items="navItems"
        :active-tab="activeTab"
        @change-tab="handleTabChange"
        @add="handleAddTransaction"
      />
    </template>
  </DashboardLayout>
</template>
