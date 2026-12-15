
<script setup>
import { ref, watch, computed } from 'vue'
import { useRouter } from 'vue-router'

import MainLayout from '../components/layout/MainLayout.vue'
import BottomNavBar from '../components/sections/home/BottomNavBar.vue'

import SettingProfileCard from '../components/sections/setting/SettingProfileCard.vue'
import SettingNotificationCard from '../components/sections/setting/SettingNotificationCard.vue'
import SettingGeneralCard from '../components/sections/setting/SettingGeneralCard.vue'
import SettingLogoutButton from '../components/sections/setting/SettingLogoutButton.vue'

import { useProfile } from '../composables/useProfile'
import { useAppSettings } from '../composables/useAppSettings'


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

// const generalItems = [
//   { key: 'accounts', label: 'จัดการบัญชี', value: '4 บัญชี' },
//   { key: 'categories', label: 'หมวดหมู่', value: '15 หมวด' },
//   { key: 'currency', label: 'สกุลเงิน', value: 'THB (฿)' },
//   { key: 'date', label: 'รูปแบบวันที่', value: '3 ธ.ค. 2569' },
//   { key: 'theme', label: 'ธีม', value: 'ตามระบบ' },
//   { key: 'password', label: 'เปลี่ยนรหัสผ่าน', value: '' },
// ]

function handleEditProfile() {
  router.push({ name: 'edit-profile' })
}

function handleTabChange(tabKey) {
  if (router.hasRoute(tabKey)) {
    router.push({ name: tabKey })
  }
}

function handleAdd() {
  router.push({ name: 'transaction-add' })
}

function handleGeneralSelect(item) {
  const routeMap = {
    accounts: 'accounts-manage',
    categories: 'categories',
    currency: 'currency-setting',
    date: 'date-format',
    theme: 'theme-settings',
    password: 'change-password',
  }

  // ตรวจสอบว่าเมนูมีการกำหนด Route หรือไม่
  const routeName = routeMap[item.key]

  if (!routeName) {
    console.warn(`ไม่พบการกำหนด Route สำหรับเมนู: ${item.key}`)
    return
  }

  // ตรวจสอบว่ามี Route อยู่ใน Router หรือไม่
  if (!router.hasRoute(routeName)) {
    console.warn(`ไม่พบ Route: ${routeName}`)

    alert(`หน้านี้ยังไม่ได้เปิดใช้งาน: ${item.label}`)
    return
  }

  // ไปยังหน้าที่เลือก
  router.push({ name: routeName })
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
const {
  currency,
  dateFormat,
} = useAppSettings()

const currencyLabels = {
  THB: 'THB (฿)',
  USD: 'USD ($)',
  EUR: 'EUR (€)',
  JPY: 'JPY (¥)',
  CNY: 'CNY (¥)',
}

const dateFormatLabels = {
  'th-short': 'พ.ศ. แบบย่อ',
  'th-full': 'พ.ศ. แบบเต็ม',
  'th-numeric': 'วัน/เดือน/พ.ศ.',
  'en-short': 'ค.ศ. แบบย่อ',
  iso: 'ปี-เดือน-วัน',
}

const generalItems = computed(() => [
  { key: 'accounts', label: 'จัดการบัญชี', value: '4 บัญชี' },
  { key: 'categories', label: 'หมวดหมู่', value: '15 หมวด' },
  {
    key: 'currency',
    label: 'สกุลเงิน',
    value: currencyLabels[currency.value],
  },
  {
    key: 'date',
    label: 'รูปแบบวันที่',
    value: dateFormatLabels[dateFormat.value],
  },
  { key: 'theme', label: 'ธีม', value: 'ตามระบบ' },
  { key: 'password', label: 'เปลี่ยนรหัสผ่าน', value: '' },
])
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
