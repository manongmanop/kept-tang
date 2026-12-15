<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

import BottomNavBar from '../components/sections/home/BottomNavBar.vue'
import BudgetHeader from '../components/sections/budget/BudgetHeader.vue'
import BudgetAlertBanner from '../components/sections/budget/BudgetAlertBanner.vue'
import BudgetSummaryCard from '../components/sections/budget/BudgetSummaryCard.vue'
import BudgetCategoryCard from '../components/sections/budget/BudgetCategoryCard.vue'

const router = useRouter()

const navItems = [
  { key: 'home', label: 'หน้าหลัก' },
  { key: 'transactions', label: 'รายการ' },
  { key: 'budget', label: 'งบ' },
  { key: 'reports', label: 'รายงาน' },
]

const totalBudget = ref(40000)

const categoryBudgets = ref([
  { id: 1, name: 'อาหาร', spent: 10880, limit: 12000 },
  { id: 2, name: 'เดินทาง', spent: 5155, limit: 6000 },
  { id: 3, name: 'ช้อปปิ้ง', spent: 4420, limit: 4000 },
  { id: 4, name: 'บิล', spent: 5730, limit: 6000 },
])

const totalSpent = computed(() => 28640)

function goBack() {
  router.back()
}

function goToEditBudget() {
  router.push({ name: 'budget-edit' })
}

function handleNavSelect(key) {
  if (key === 'home') router.push({ name: 'home' })
  else if (key === 'transactions') router.push({ name: 'transactions' })
  else if (key === 'budget') router.push({ name: 'budget' })
  else if (key === 'reports') router.push({ name: 'reports' })
}
</script>

<template>
  <div class="min-h-screen bg-[#E3F2FD] text-[#0D47A1] flex justify-center">
    <div class="w-full max-w-[390px] min-h-screen flex flex-col pb-24">
      <BudgetHeader title="งบประมาณ" @back="goBack" />

      <main class="flex-1 flex flex-col gap-3.5 px-4 py-2 overflow-y-auto">
        <BudgetAlertBanner
          prefix="เกินงบ:"
          message="ช้อปปิ้งเกิน ฿420 · อาหารใช้ไป 91%"
        />

        <BudgetSummaryCard
          :total-budget="totalBudget"
          :spent="totalSpent"
          @edit="goToEditBudget"
        />

        <BudgetCategoryCard :categories="categoryBudgets" />
      </main>

      <BottomNavBar
        :nav-items="navItems"
        active-tab="budget"
        @change-tab="handleNavSelect"
        @add="router.push({ name: 'transaction-add' })"
      />
    </div>
  </div>
</template>
