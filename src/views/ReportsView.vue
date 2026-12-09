<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

import BottomNavBar from '../components/sections/home/BottomNavBar.vue'
import ReportHeader from '../components/sections/reports/ReportHeader.vue'
import ReportPeriodTabs from '../components/sections/reports/ReportPeriodTabs.vue'
import ReportDateNavigator from '../components/sections/reports/ReportDateNavigator.vue'
import ReportDailyTab from '../components/sections/reports/ReportDailyTab.vue'
import ReportWeeklyTab from '../components/sections/reports/ReportWeeklyTab.vue'
import ReportMonthlyTab from '../components/sections/reports/ReportMonthlyTab.vue'

const router = useRouter()

const navItems = [
  { key: 'home', label: 'หน้าหลัก' },
  { key: 'transactions', label: 'รายการ' },
  { key: 'budget', label: 'งบ' },
  { key: 'reports', label: 'รายงาน' },
]

const activePeriod = ref('daily') // 'daily' | 'weekly' | 'monthly'

const dateLabel = computed(() => {
  if (activePeriod.value === 'weekly') return 'สัปดาห์ที่ 4 ของเดือน'
  return 'วันนี้ · 3 ธ.ค. 2569'
})

function handleTabChange(key) {
  if (router.hasRoute(key)) {
    router.push({ name: key })
  }
}
</script>

<template>
  <div class="min-h-screen bg-[#E3F2FD] text-[#0D47A1] flex justify-center">
    <div class="w-full max-w-[390px] min-h-screen flex flex-col pb-24">
      <ReportHeader @back="router.back()" />

      <main class="flex-1 flex flex-col gap-3.5 px-4 py-2 overflow-y-auto">
        <ReportPeriodTabs v-model="activePeriod" />

        <ReportDateNavigator
          v-if="activePeriod !== 'monthly'"
          :label="dateLabel"
        />

        <ReportDailyTab v-if="activePeriod === 'daily'" />
        <ReportWeeklyTab v-else-if="activePeriod === 'weekly'" />
        <ReportMonthlyTab v-else />
      </main>

      <BottomNavBar
        :nav-items="navItems"
        active-tab="reports"
        @change-tab="handleTabChange"
        @add="router.push('/transactions/add')"
      />
    </div>
  </div>
</template>
