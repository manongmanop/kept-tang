<script setup>
import { ref, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

import MainLayout from '../components/layout/MainLayout.vue'
import BottomNavBar from '../components/sections/home/BottomNavBar.vue'

import SlipUpload from '../components/sections/scan-slip/SlipUpload.vue'
import SlipPreview from '../components/sections/scan-slip/SlipPreview.vue'
import SlipProcessing from '../components/sections/scan-slip/SlipProcessing.vue'
import SlipResultForm from '../components/sections/scan-slip/SlipResultForm.vue'
import SlipError from '../components/sections/scan-slip/SlipError.vue'

import { useTransactions } from '../composables/useTransactions'

// Router
const router = useRouter()
const { addTransaction } = useTransactions()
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
const scanErrorMessage = ref('')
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
  if (!file) return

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
// ยกเลิกการประมวลผลและกลับไปหน้า Preview
function handleCancelProcessing() {
  clearInterval(processingTimer)
  processingTimer = null

  scanProgress.value = 0
  scanStep.value = 'preview'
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
  try {
    // ตรวจสอบข้อมูลพื้นฐาน
    if (!data || typeof data !== 'object') {
      feedbackMessage.value = 'ไม่พบข้อมูลรายการ'
      return
    }

    const amount = Number(data.amount)

    const isValidDate =
      /^\d{4}-\d{2}-\d{2}$/.test(data.date || '') &&
      !Number.isNaN(new Date(`${data.date}T00:00:00`).getTime()) &&
      new Date(`${data.date}T00:00:00`).toISOString().slice(0, 10) === data.date

    const isValidTime =
      /^([01]\d|2[0-3]):[0-5]\d$/.test(data.time || '')

    if (
      !data.title?.trim() ||
      !Number.isFinite(amount) ||
      amount <= 0 ||
      !isValidDate ||
      !isValidTime ||
      !data.category?.trim() ||
      !data.method?.trim() ||
      !['income', 'expense'].includes(data.type)
    ) {
      feedbackMessage.value = 'กรุณาตรวจสอบข้อมูลให้ครบถ้วนและถูกต้อง'
      return
    }

    // เพิ่มรายการลง Mock Transaction
    const savedTransaction = addTransaction({
      ...data,
      title: data.title.trim(),
      amount,
    })

    console.log('Saved transaction:', savedTransaction)

    // ป้องกันการกดบันทึกซ้ำ
    handleRemoveImage()

    // กลับไปหน้า Transactions
    router.push({
      name: 'transactions',
      query: {
        saved: 'success',
      },
    })
  } catch (error) {
    console.error('Save transaction failed:', error)

    feedbackMessage.value =
      'ไม่สามารถบันทึกรายการได้ กรุณาลองอีกครั้ง'
  }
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
// แสดงหน้าสแกนไม่สำเร็จ
function handleScanError(message) {
  clearInterval(processingTimer)
  processingTimer = null
  scanProgress.value = 0

  scanErrorMessage.value =
    message || 'ระบบไม่สามารถอ่านข้อความจากสลิปได้'

  scanStep.value = 'error'
}

// ลองสแกนอีกครั้ง
function handleRetryScan() {
  scanErrorMessage.value = ''
  scanProgress.value = 0

  handleConfirmScan()
}

// เปลี่ยนรูปภาพ
function handleChangeFromError() {
  handleRemoveImage()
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

      <!-- Header: แสดงเฉพาะหน้า Upload -->
      <div
        v-if="scanStep === 'upload'"
        class="flex items-center gap-3"
      >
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
            <path d="m15 18-6-6 6-6" />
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

      <!-- Introduction: แสดงเฉพาะหน้า Upload -->
      <div
        v-if="scanStep === 'upload'"
        class="rounded-2xl bg-[#E3F2FD] p-4"
      >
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
        :file-size="selectedFile?.size || 0"
        @change="handleChangeImage"
        @remove="handleRemoveImage"
        @confirm="handleConfirmScan"
      />

      <!-- Processing -->
      <SlipProcessing
        v-else-if="scanStep === 'processing'"
        :progress="scanProgress"
        :image-url="previewUrl"
        @cancel="handleCancelProcessing"
      />
      <!-- Error -->
     <SlipError
        v-else-if="scanStep === 'error'"
        :message="scanErrorMessage"
        @retry="handleRetryScan"
        @change="handleChangeFromError"
    />
      <!-- Result -->
      <SlipResultForm
        v-else-if="scanStep === 'result'"
        v-model="resultData"
        :image-url="previewUrl"
        @save="handleSaveResult"
        @rescan="handleRescan"
      />

      <!-- Feedback -->
      <div
        v-if="feedbackMessage"
        class="rounded-xl bg-blue-50 p-4
               text-sm text-blue-700"
      >
        {{ feedbackMessage }}
      </div>

      <!-- Information: แสดงเฉพาะหน้า Upload -->
      <div
        v-if="scanStep === 'upload'"
        class="flex gap-3 rounded-xl
               border border-[#DCEAF5] p-4"
      >
        <span class="text-[#2196F3]">ⓘ</span>

        <p class="text-xs leading-5 text-slate-500">
          เพื่อให้ระบบอ่านข้อความได้ถูกต้อง
          ควรใช้ภาพสลิปที่ชัดเจน ไม่เบลอ
          และเห็นข้อมูลครบถ้วน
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

