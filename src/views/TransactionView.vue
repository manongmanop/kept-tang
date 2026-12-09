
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
import TransactionSelectionBar from '../components/sections/transactions/TransactionSelectionBar.vue'
import TransactionDetailModal from '../components/sections/transactions/TransactionDetailModal.vue'
import TransactionEditSheet from '../components/sections/transactions/TransactionEditSheet.vue'
import TransactionDeleteModal from '../components/sections/transactions/TransactionDeleteModal.vue'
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
  router.push('/transactions/add')
}

// Selection & Detail/Edit/Delete State
const selectionMode = ref(false)
const selectedIds = ref([])
const activeTransaction = ref(null)
const showDetailModal = ref(false)
const showEditSheet = ref(false)
const showDeleteModal = ref(false)

const allVisibleIds = computed(() =>
  groupedTransactions.value.flatMap((g) => g.transactions.map((t) => t.id))
)

const allSelected = computed(
  () =>
    allVisibleIds.value.length > 0 &&
    allVisibleIds.value.every((id) => selectedIds.value.includes(id))
)

function toggleSelection(id) {
  const idx = selectedIds.value.indexOf(id)
  if (idx === -1) {
    selectedIds.value.push(id)
  } else {
    selectedIds.value.splice(idx, 1)
  }
}

function toggleSelectAll() {
  if (allSelected.value) {
    selectedIds.value = []
  } else {
    selectedIds.value = [...allVisibleIds.value]
  }
}

function exitSelectionMode() {
  selectionMode.value = false
  selectedIds.value = []
}

function handleItemClick(transaction) {
  if (selectionMode.value) {
    toggleSelection(transaction.id)
    return
  }
  activeTransaction.value = transaction
  showDetailModal.value = true
}

function handleItemLongPress(transaction) {
  if (!selectionMode.value) {
    selectionMode.value = true
    selectedIds.value = [transaction.id]
  }
}

function openEditFromSelection() {
  if (selectedIds.value.length !== 1) return
  const target = transactions.value.find((t) => t.id === selectedIds.value[0])
  if (target) {
    activeTransaction.value = target
    showEditSheet.value = true
  }
}

function openDeleteFromSelection() {
  if (selectedIds.value.length === 0) return
  if (selectedIds.value.length === 1) {
    activeTransaction.value =
      transactions.value.find((t) => t.id === selectedIds.value[0]) || null
  } else {
    activeTransaction.value = null
  }
  showDeleteModal.value = true
}

function openEditFromDetail(transaction) {
  activeTransaction.value = transaction
  showDetailModal.value = false
  showEditSheet.value = true
}

function openDeleteFromDetail(transaction) {
  activeTransaction.value = transaction
  selectedIds.value = [transaction.id]
  showDetailModal.value = false
  showDeleteModal.value = true
}

function handleSaveEdit(payload) {
  const target = transactions.value.find((t) => t.id === payload.id)
  if (target) {
    target.title = payload.title
    target.amount = payload.amount
    target.category = payload.category
    target.method = payload.method
    target.note = payload.note
  }
  showEditSheet.value = false
  exitSelectionMode()
}

function handleConfirmDelete() {
  const idsToDelete =
    selectedIds.value.length > 0
      ? selectedIds.value
      : activeTransaction.value
        ? [activeTransaction.value.id]
        : []

  transactions.value = transactions.value.filter(
    (t) => !idsToDelete.includes(t.id)
  )
  showDeleteModal.value = false
  activeTransaction.value = null
  exitSelectionMode()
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
      <!-- Selection Bar or Header -->
      <TransactionSelectionBar
        v-if="selectionMode"
        :selected-count="selectedIds.length"
        :all-selected="allSelected"
        @close="exitSelectionMode"
        @toggle-all="toggleSelectAll"
      />
      <TransactionHeader
        v-else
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
              :selection-mode="selectionMode"
              :selected-ids="selectedIds"
              @item-click="handleItemClick"
              @item-long-press="handleItemLongPress"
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
      <p
        v-if="selectionMode"
        class="text-center text-xs text-slate-500 sm:text-sm"
      >
        แตะรายการเพื่อเลือกเพิ่ม · ถ้าเลือกมากกว่า 1 รายการ จะลบได้อย่างเดียว
      </p>
      <p
        v-else
        class="text-center text-xs text-slate-500 sm:text-sm"
      >
        แตะรายการเพื่อดูรายละเอียด · กดค้างเพื่อเลือกลบ/แก้ไข
      </p>
    </div>

    <template #bottom-nav>
      <div
        v-if="selectionMode"
        class="fixed inset-x-0 bottom-0 z-20 bg-white border-t border-slate-100 px-4 pt-3 pb-6 flex justify-center shadow-[0_-4px_20px_rgba(13,71,161,0.06)]"
      >
        <div class="w-full max-w-[390px] grid grid-cols-2 gap-3">
          <button
            type="button"
            class="h-12 rounded-[12px] border border-[#EF9A9A] bg-white text-[#C62828] text-[14px] font-semibold cursor-pointer disabled:opacity-40"
            :disabled="selectedIds.length === 0"
            @click="openDeleteFromSelection"
          >
            ลบ
          </button>
          <button
            type="button"
            class="h-12 rounded-[12px] bg-[#0D47A1] text-white text-[14px] font-semibold cursor-pointer disabled:opacity-40"
            :disabled="selectedIds.length !== 1"
            @click="openEditFromSelection"
          >
            แก้ไข
          </button>
        </div>
      </div>
      <BottomNavBar
        v-else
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
  <TransactionDetailModal
    :show="showDetailModal"
    :transaction="activeTransaction"
    @close="showDetailModal = false"
    @edit="openEditFromDetail"
    @delete="openDeleteFromDetail"
  />
  <TransactionEditSheet
    :show="showEditSheet"
    :transaction="activeTransaction"
    @close="showEditSheet = false"
    @save="handleSaveEdit"
  />
  <TransactionDeleteModal
    :show="showDeleteModal"
    :transaction="activeTransaction"
    :selected-count="selectedIds.length"
    @close="showDeleteModal = false"
    @confirm="handleConfirmDelete"
  />
  </MainLayout>
</template>
