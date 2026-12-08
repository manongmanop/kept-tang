
<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

import MainLayout from '../components/layout/MainLayout.vue'
import BottomNavBar from '../components/sections/home/BottomNavBar.vue'

import TransactionHeader from '../components/sections/transactions/TransactionHeader.vue'
import TransactionSearch from '../components/sections/transactions/TransactionSearch.vue'
import TransactionFilters from '../components/sections/transactions/TransactionFilters.vue'
import TransactionGroup from '../components/sections/transactions/TransactionGroup.vue'
import TransactionFilterSheet from '../components/sections/transactions/TransactionFilterSheet.vue'
const router = useRouter()

// Navigation
const navItems = [
  { key: 'home', label: 'หน้าหลัก' },
  { key: 'transactions', label: 'รายการ' },
  { key: 'budget', label: 'งบ' },
  { key: 'reports', label: 'รายงาน' },
]

const activeTab = ref('transactions')

// Search and Filter
const searchQuery = ref('')
const selectedFilter = ref('all')
const selectedMonth = ref('2026-12')

// Mock Transactions
const transactions = ref([
  {
  id: 1,
  title: 'ข้าวมันไก่ ร้านป้าแดง',
  time: '12:14',
  method: 'เงินสด',
  amount: 65,
  type: 'expense',
  category: 'อาหาร',
  date: '2026-12-03',
  dateLabel: 'วันนี้',
  month: '2026-12',
},
{
  id: 2,
  title: 'กาแฟ Amazon',
  time: '08:40',
  method: 'E-Wallet',
  amount: 85,
  type: 'expense',
  category: 'อาหาร',
  date: '2026-12-03',
  dateLabel: 'วันนี้',
  month: '2026-12',
},
{
  id: 3,
  title: 'เติมน้ำมัน ปตท.',
  time: '18:05',
  method: 'บัตรเครดิต',
  amount: 500,
  type: 'expense',
  category: 'เดินทาง',
  date: '2026-12-02',
  dateLabel: 'เมื่อวาน',
  month: '2026-12',
},
{
  id: 4,
  title: 'รถไฟฟ้า BTS',
  time: '08:12',
  method: 'E-Wallet',
  amount: 44,
  type: 'expense',
  category: 'เดินทาง',
  date: '2026-12-02',
  dateLabel: 'เมื่อวาน',
  month: '2026-12',
},
{
  id: 5,
  title: 'เงินเดือน',
  time: 'ทั้งวัน',
  method: 'โอนเงิน',
  amount: 45000,
  type: 'income',
  category: 'อื่น ๆ',
  date: '2026-12-01',
  dateLabel: '1 ธ.ค.',
  month: '2026-12',
},
])

// Filter Transactions
const filteredTransactions = computed(() => {
  return transactions.value.filter(transaction => {
    const filters = appliedFilters.value

    const matchesSearch = transaction.title
      .toLowerCase()
      .includes(searchQuery.value.trim().toLowerCase())

    // ตัวกรองเดิมด้านบน
    const matchesType =
      selectedFilter.value === 'all' ||
      transaction.type === selectedFilter.value

    const matchesMonth =
      transaction.month === selectedMonth.value

    // ตัวกรองจาก Filter Sheet
    const matchesSheetType =
      filters.type === 'all' ||
      transaction.type === filters.type

    const matchesCategory =
      filters.categories.length === 0 ||
      filters.categories.includes(transaction.category)

    const matchesMethod =
      filters.methods.length === 0 ||
      filters.methods.includes(transaction.method)

    const matchesDate =
      !transaction.date ||
      (
        transaction.date >= filters.startDate &&
        transaction.date <= filters.endDate
      )

    return (
      matchesSearch &&
      matchesType &&
      matchesMonth &&
      matchesSheetType &&
      matchesCategory &&
      matchesMethod &&
      matchesDate
    )
  })
})

// Group Transactions by Date
const groupedTransactions = computed(() => {
  const groups = new Map()

  filteredTransactions.value.forEach(transaction => {
    if (!groups.has(transaction.dateLabel)) {
      groups.set(transaction.dateLabel, [])
    }

    groups.get(transaction.dateLabel).push(transaction)
  })

  return Array.from(groups, ([title, items]) => ({
    title,
    transactions: items,
  }))
})

// Feedback
const feedbackMessage = ref('')
let feedbackTimeout = null

function showFeedback(message) {
  feedbackMessage.value = message

  clearTimeout(feedbackTimeout)

  feedbackTimeout = setTimeout(() => {
    feedbackMessage.value = ''
  }, 2500)
}

// Navigation Actions
function handleBack() {
  router.push({ name: 'home' })
}

function handleAdd() {
  showFeedback('ฟังก์ชันเพิ่มรายการกำลังอยู่ระหว่างพัฒนา')
}

function handleTabChange(tabKey) {
  if (router.hasRoute(tabKey)) {
    router.push({ name: tabKey })
  } else {
    const selected = navItems.find(item => item.key === tabKey)

    if (selected) {
      showFeedback(`เมนู "${selected.label}" กำลังอยู่ระหว่างพัฒนา`)
    }
  }
}

onUnmounted(() => {
  clearTimeout(feedbackTimeout)
})
// Filter Sheet State
const isFilterSheetOpen = ref(false)

const appliedFilters = ref({
  datePreset: 'month',
  startDate: '2026-12-01',
  endDate: '2026-12-04',
  type: 'all',
  categories: [],
  methods: [],
})

function handleApplyFilters(filters) {
  appliedFilters.value = filters
}
</script>

<template>
  <MainLayout
    :nav-items="navItems"
    :active-tab="activeTab"
    @change-tab="handleTabChange"
    @add="handleAdd"
  >
    <div class="space-y-5">
      <!-- Header -->
      <TransactionHeader
        @back="handleBack"
        @add="handleAdd"
      />

      <!-- Search -->
      <!-- <TransactionSearch v-model="searchQuery" /> -->
       <!-- Search & Filter Button -->
<div class="flex items-center gap-2">
  <!-- Search Input -->
  <div class="min-w-0 flex-1">
    <TransactionSearch v-model="searchQuery" />
  </div>

  <!-- Filter Button -->
  <button
    type="button"
    @click="isFilterSheetOpen = true"
    aria-label="เปิดตัวกรองรายการ"
    class="flex h-[54px] w-[54px] shrink-0
           items-center justify-center rounded-2xl
           border border-border bg-white text-primary
           transition hover:bg-surface"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="23"
      height="23"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M4 7h16M7 12h10m-7 5h4" />
    </svg>
  </button>
</div>

      <!-- Filters -->
      <TransactionFilters
        v-model="selectedFilter"
        v-model:selected-month="selectedMonth"
      />

      <!-- Feedback -->
      <div
        v-if="feedbackMessage"
        role="status"
        class="rounded-xl border border-border bg-white
               px-4 py-3 text-sm font-semibold text-primary"
      >
        {{ feedbackMessage }}
      </div>

      <!-- Transaction List -->
      <div
        class="rounded-3xl border border-border/40
               bg-white p-4 shadow-sm sm:p-5"
      >
        <template v-if="groupedTransactions.length">
          <div class="space-y-4">
            <TransactionGroup
              v-for="group in groupedTransactions"
              :key="group.title"
              :title="group.title"
              :transactions="group.transactions"
            />
          </div>
        </template>

        <!-- Empty State -->
        <div
          v-else
          class="flex flex-col items-center justify-center
                 py-12 text-center"
        >
          <div
            class="mb-3 flex h-16 w-16 items-center
                   justify-center rounded-full bg-surface"
          >
            <span class="text-2xl text-primary">⌕</span>
          </div>

          <h3 class="font-bold text-slate-700">
            ไม่พบรายการธุรกรรม
          </h3>

          <p class="mt-1 text-sm text-slate-500">
            ลองเปลี่ยนคำค้นหาหรือตัวกรองอีกครั้ง
          </p>
        </div>
      </div>

      <!-- Hint -->
      <p class="text-center text-xs text-slate-500 sm:text-sm">
        รายการธุรกรรมทั้งหมด · ข้อมูลตัวอย่าง Frontend
      </p>
    </div>

    <template #bottom-nav>
      <BottomNavBar
        :nav-items="navItems"
        :active-tab="activeTab"
        @change-tab="handleTabChange"
        @add="handleAdd"
      />
    </template> 
     <TransactionFilterSheet
    v-model="isFilterSheetOpen"
    :transactions="transactions"
    :filters="appliedFilters"
    @apply="handleApplyFilters"
  />  
  </MainLayout>
</template>
