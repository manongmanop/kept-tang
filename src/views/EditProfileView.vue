
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import MainLayout from '../components/layout/MainLayout.vue'
import BottomNavBar from '../components/sections/home/BottomNavBar.vue'

import ProfileAvatar from '../components/sections/setting/ProfileAvatar.vue'
import ProfileForm from '../components/sections/setting/ProfileForm.vue'
import ProfileActionBar from '../components/sections/setting/ProfileActionBar.vue'

import { useProfile } from '../composables/useProfile'

const router = useRouter()
const { profile, updateProfile } = useProfile()

const formRef = ref(null)
const isSaving = ref(false)

const draft = ref({
  ...profile.value,
})

const navItems = [
  { key: 'home', label: 'หน้าหลัก' },
  { key: 'transactions', label: 'รายการ' },
  { key: 'budget', label: 'งบประมาณ' },
  { key: 'reports', label: 'รายงาน' },
]

const activeTab = 'home'

function handleCancel() {
  router.push({ name: 'setting' })
}

function handleTabChange(tabKey) {
  if (router.hasRoute(tabKey)) {
    router.push({ name: tabKey })
  }
}

function handleAdd() {
  router.push({ name: 'transactions' })
}

function handleSave() {
  if (isSaving.value) return

  const isValid = formRef.value?.validateForm()

  if (!isValid) return

  isSaving.value = true

  try {
    const success = updateProfile({
      ...draft.value,
      name: draft.value.name.trim(),
      email: draft.value.email.trim(),
      phone: draft.value.phone.trim(),
    })

    if (!success) {
      alert('ไม่สามารถบันทึกข้อมูลได้ กรุณาลองอีกครั้ง')
      return
    }

    router.push({ name: 'setting' })
  } finally {
    isSaving.value = false
  }
}
</script>

<template>
  <MainLayout
    :nav-items="navItems"
    :active-tab="activeTab"
    @change-tab="handleTabChange"
    @add="handleAdd"
  >
    <div class="mx-auto max-w-5xl space-y-6 px-4 py-6 pb-36">
      <!-- Header -->
      <header class="flex items-center gap-4">
        <button
          type="button"
          @click="handleCancel"
          class="flex h-14 w-14 shrink-0 items-center justify-center
          rounded-2xl border border-[#90CAF9] bg-white
          text-2xl font-bold text-[#0D47A1]
          hover:bg-[#E3F2FD]"
          aria-label="กลับหน้าตั้งค่า"
        >
          ‹
        </button>

        <h1 class="text-2xl font-bold text-[#0D47A1]">
          แก้ไขโปรไฟล์
        </h1>
      </header>

      <!-- Avatar -->
      <ProfileAvatar
        v-model="draft.avatar"
        :name="draft.name"
      />

      <!-- Profile Form -->
      <ProfileForm
        ref="formRef"
        v-model="draft"
      />
    </div>

    <!-- Bottom Navigation -->
    <!-- <template #bottom-nav>
      <BottomNavBar
        :nav-items="navItems"
        :active-tab="activeTab"
        @change-tab="handleTabChange"
      />
    </template> -->

    <!-- Fixed Action Bar -->
    <ProfileActionBar
      :loading="isSaving"
      @cancel="handleCancel"
      @save="handleSave"
    />
  </MainLayout>
</template>
