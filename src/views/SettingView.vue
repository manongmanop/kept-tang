
<script setup>
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'

import MainLayout from '../components/layout/MainLayout.vue'
import BottomNavBar from '../components/sections/home/BottomNavBar.vue'

import SettingProfileCard from '../components/sections/setting/SettingProfileCard.vue'
import SettingNotificationCard from '../components/sections/setting/SettingNotificationCard.vue'
import SettingGeneralCard from '../components/sections/setting/SettingGeneralCard.vue'
import SettingLogoutButton from '../components/sections/setting/SettingLogoutButton.vue'

import { useProfile } from '../composables/useProfile'

const router = useRouter()
const { profile } = useProfile()

const navItems = [
  { key: 'home', label: 'หน้าหลัก' },
  { key: 'transactions', label: 'รายการ' },
  { key: 'budget', label: 'งบประมาณ' },
  { key: 'reports', label: 'รายงาน' },
]

const activeTab = 'home'

const budgetAlert = ref(true)
const weeklySummary = ref(true)

const generalItems = [
  { key: 'accounts', label: 'จัดการบัญชี', value: '4 บัญชี' },
  { key: 'categories', label: 'หมวดหมู่', value: '15 หมวด' },
  { key: 'currency', label: 'สกุลเงิน', value: 'THB (฿)' },
  { key: 'date', label: 'รูปแบบวันที่', value: '3 ธ.ค. 2569' },
  { key: 'theme', label: 'ธีม', value: 'ตามระบบ' },
  { key: 'password', label: 'เปลี่ยนรหัสผ่าน', value: '' },
]

function handleEditProfile() {
  router.push({ name: 'edit-profile' })
}

function handleTabChange(tabKey) {
  if (router.hasRoute(tabKey)) {
    router.push({ name: tabKey })
  }
}

function handleAdd() {
  router.push({ name: 'transactions' })
}

function handleGeneralSelect(item) {
  alert(`เมนู "${item.label}" ยังไม่ได้เปิดใช้งาน`)
}

function handleNotificationSettings() {
  alert('การตั้งค่าการแจ้งเตือนเพิ่มเติมยังไม่ได้เปิดใช้งาน')
}

function handleLogout() {
  const confirmed = window.confirm('คุณต้องการออกจากระบบหรือไม่?')

  if (!confirmed) return

  router.push({ name: 'login' })
}

watch(
  [budgetAlert, weeklySummary],
  ([budget, summary]) => {
    localStorage.setItem(
      'kept_notification_settings',
      JSON.stringify({
        budgetAlert: budget,
        weeklySummary: summary,
      }),
    )
  },
)

try {
  const savedSettings = JSON.parse(
    localStorage.getItem('kept_notification_settings') || '{}',
  )

  budgetAlert.value = savedSettings.budgetAlert ?? true
  weeklySummary.value = savedSettings.weeklySummary ?? true
} catch (error) {
  console.error('Load notification settings failed:', error)
}
</script>

<template>
  <MainLayout
    :nav-items="navItems"
    :active-tab="activeTab"
    @change-tab="handleTabChange"
    @add="handleAdd"
  >
    <div class="mx-auto max-w-5xl space-y-6 px-4 py-6 pb-28">
      <!-- Header -->
      <header>
        <h1 class="text-3xl font-bold text-[#0D47A1]">
          ตั้งค่า
        </h1>
      </header>

      <!-- Profile -->
      <SettingProfileCard
        :profile="profile"
        @edit="handleEditProfile"
      />

      <!-- Notifications -->
      <SettingNotificationCard
        v-model:budget-alert="budgetAlert"
        v-model:weekly-summary="weeklySummary"
        @open-settings="handleNotificationSettings"
      />

      <!-- General -->
      <SettingGeneralCard
        :items="generalItems"
        @select="handleGeneralSelect"
      />

      <!-- Logout -->
      <SettingLogoutButton @logout="handleLogout" />
    </div>

    <template #bottom-nav>
      <BottomNavBar
        :nav-items="navItems"
        :active-tab="activeTab"
        @change-tab="handleTabChange"
      />
    </template>
  </MainLayout>
</template>
