
<script setup>
import { ref, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

import MainLayout from '../components/layout/MainLayout.vue'
import BottomNavBar from '../components/sections/home/BottomNavBar.vue'

import SlipUpload from '../components/sections/scan-slip/SlipUpload.vue'
import SlipPreview from '../components/sections/scan-slip/SlipPreview.vue'
import SlipProcessing from '../components/sections/scan-slip/SlipProcessing.vue'
import SlipResultForm from '../components/sections/scan-slip/SlipResultForm.vue'

// Router
const router = useRouter()

// Navigation
const navItems = [
  { key: 'home', label: 'หน้าหลัก' },
  { key: 'transactions', label: 'รายการ' },
  { key: 'budget', label: 'งบ' },
  { key: 'reports', label: 'รายงาน' },
]

const activeTab = ref('home')

// Slip State
const selectedFile = ref(null)
const previewUrl = ref('')
const feedbackMessage = ref('')

// Processing State
const scanStep = ref('upload')
const scanProgress = ref(0)

let processingTimer = null

// OCR Mock Data
const resultData = ref({
  type: 'expense',
  title: 'รายการจากสลิป (ตัวอย่าง)',
  amount: '1250.00',
  category: 'อื่น ๆ',
  date: '2026-12-09',
  time: '10:30',
  method: 'โอนเงิน',
})

// รับภาพจาก SlipUpload
function handleFileSelect(file) {
  if (previewUrl.value) {
    URL.revokeObjectURL(previewUrl.value)
  }

  clearInterval(processingTimer)
  processingTimer = null

  selectedFile.value = file
  previewUrl.value = URL.createObjectURL(file)

  scanProgress.value = 0
  feedbackMessage.value = ''
  scanStep.value = 'preview'
}

// ลบภาพ
function handleRemoveImage() {
  clearInterval(processingTimer)
  processingTimer = null

  if (previewUrl.value) {
    URL.revokeObjectURL(previewUrl.value)
  }

  selectedFile.value = null
  previewUrl.value = ''
  scanProgress.value = 0
  feedbackMessage.value = ''
  scanStep.value = 'upload'
}

// เปลี่ยนภาพ
function handleChangeImage() {
  handleRemoveImage()
}

// เริ่มประมวลผลภาพ
function handleConfirmScan() {
  if (!selectedFile.value) return

  clearInterval(processingTimer)

  scanStep.value = 'processing'
  scanProgress.value = 0
  feedbackMessage.value = ''

  // จำลอง OCR Processing
  processingTimer = setInterval(() => {
    scanProgress.value = Math.min(
      scanProgress.value + 10,
      100
    )

    if (scanProgress.value >= 100) {
      clearInterval(processingTimer)
      processingTimer = null

      scanStep.value = 'result'
    }
  }, 180)
}

// กลับไปตรวจสอบภาพ
function handleRescan() {
  clearInterval(processingTimer)
  processingTimer = null

  scanProgress.value = 0
  scanStep.value = 'preview'
}

// บันทึกผลลัพธ์
function handleSaveResult(data) {
  console.log('Transaction data:', data)

  feedbackMessage.value =
    'ตรวจสอบข้อมูลเรียบร้อยแล้ว (ยังไม่ได้บันทึกลงฐานข้อมูล)'
}

// Navigation
function handleBack() {
  router.push({ name: 'home' })
}

function handleTabChange(tabKey) {
  if (router.hasRoute(tabKey)) {
    router.push({ name: tabKey })
  }
}

// Cleanup
onUnmounted(() => {
  clearInterval(processingTimer)

  if (previewUrl.value) {
    URL.revokeObjectURL(previewUrl.value)
  }
})
</script>

<template>
  <MainLayout
    :nav-items="navItems"
    :active-tab="activeTab"
    @change-tab="handleTabChange"
  >
    <div class="space-y-6 pb-6">

      <!-- Header -->
      <div class="flex items-center gap-3">
        <button
          type="button"
          @click="handleBack"
          aria-label="ย้อนกลับ"
          class="flex h-10 w-10 items-center justify-center
                 rounded-full bg-[#E3F2FD] text-[#0D47A1]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            class="h-5 w-5"
          >
            <path d="m15 18-6-6 6-6"/>
          </svg>
        </button>

        <div>
          <h1 class="text-xl font-bold text-[#0D47A1]">
            สแกนสลิป
          </h1>
          <p class="text-sm text-slate-500">
            บันทึกรายการจากภาพสลิปอัตโนมัติ
          </p>
        </div>
      </div>

      <!-- Introduction -->
      <div class="rounded-2xl bg-[#E3F2FD] p-4">
        <h2 class="font-semibold text-[#0D47A1]">
          อัปโหลดสลิปของคุณ
        </h2>
        <p class="mt-1 text-sm text-slate-600">
          เลือกรูปภาพสลิปโอนเงินที่ต้องการนำมาบันทึกรายการ
        </p>
      </div>

      <!-- Upload -->
      <SlipUpload
        v-if="scanStep === 'upload'"
        @select="handleFileSelect"
      />

      <!-- Preview -->
      <SlipPreview
        v-else-if="scanStep === 'preview'"
        :image-url="previewUrl"
        :file-name="selectedFile?.name || ''"
        @change="handleChangeImage"
        @remove="handleRemoveImage"
        @confirm="handleConfirmScan"
      />

      <!-- Processing -->
      <SlipProcessing
        v-else-if="scanStep === 'processing'"
        :progress="scanProgress"
      />

      <!-- Result -->
      <SlipResultForm
        v-else-if="scanStep === 'result'"
        v-model="resultData"
        @save="handleSaveResult"
        @rescan="handleRescan"
      />

      <!-- Feedback -->
      <div
        v-if="feedbackMessage"
        class="rounded-xl bg-blue-50 p-4 text-sm text-blue-700"
      >
        {{ feedbackMessage }}
      </div>

      <!-- Information -->
      <div class="flex gap-3 rounded-xl border border-[#DCEAF5] p-4">
        <span class="text-[#2196F3]">ⓘ</span>
        <p class="text-xs leading-5 text-slate-500">
          เพื่อให้ระบบอ่านข้อความได้ถูกต้อง
          ควรใช้ภาพสลิปที่ชัดเจน ไม่เบลอ และเห็นข้อมูลครบถ้วน
        </p>
      </div>

    </div>

    <!-- Bottom Navbar -->
    <template #bottom-nav>
      <BottomNavBar
        :nav-items="navItems"
        :active-tab="activeTab"
        @change-tab="handleTabChange"
      />
    </template>

  </MainLayout>
</template>
