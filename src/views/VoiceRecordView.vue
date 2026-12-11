
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

import VoiceProcessing from '../components/sections/voice-record/VoiceProcessing.vue'
import VoiceError from '../components/sections/voice-record/VoiceError.vue'
import VoicePreview from '../components/sections/voice-record/VoicePreview.vue'

import { useTransactions } from '../composables/useTransactions'

const router = useRouter()
const { addTransaction } = useTransactions()

const scanStep = ref('recording')

const isSupported = ref(false)
const isListening = ref(false)

const transcript = ref('')
const interimTranscript = ref('')
const errorMessage = ref('')

const resultData = ref({
  type: 'expense',
  title: '',
  amount: '',
  category: 'อื่น ๆ',
  date: new Date().toLocaleDateString('en-CA'),
  time: new Date().toTimeString().slice(0, 5),
  method: 'เงินสด',
})

const examples = [
  'วันนี้จ่ายค่าข้าว 65 บาท ด้วยเงินสด',
  'เมื่อวานเติมน้ำมัน 500 บาท',
  'วันนี้ได้เงินเดือน 18,000 บาท',
]

let recognition = null
let finalTranscript = ''
let processingTimer = null

// เริ่มต้นระบบรับเสียง
onMounted(() => {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition

  if (!SpeechRecognition) {
    errorMessage.value =
      'เบราว์เซอร์นี้ไม่รองรับการบันทึกเสียง'
    scanStep.value = 'error'
    return
  }

  isSupported.value = true

  recognition = new SpeechRecognition()
  recognition.lang = 'th-TH'
  recognition.continuous = true
  recognition.interimResults = true

  recognition.onstart = () => {
    isListening.value = true
    errorMessage.value = ''
  }

  recognition.onresult = (event) => {
    interimTranscript.value = ''

    for (let i = event.resultIndex; i < event.results.length; i++) {
      const text = event.results[i][0].transcript

      if (event.results[i].isFinal) {
        finalTranscript += text
      } else {
        interimTranscript.value += text
      }
    }

    transcript.value =
      `${finalTranscript}${interimTranscript.value}`.trim()
  }

  recognition.onerror = (event) => {
  const messages = {
    'not-allowed': 'ไม่ได้รับอนุญาตให้ใช้ไมโครโฟน กรุณาเปิดสิทธิ์ก่อนใช้งาน',
    'no-speech': 'ไม่ได้ยินเสียงของคุณ กรุณาพูดใกล้ไมโครโฟน',
    'audio-capture': 'ไม่พบไมโครโฟน กรุณาตรวจสอบอุปกรณ์',
    'network': 'ไม่สามารถเชื่อมต่อบริการรู้จำเสียงได้ กรุณาตรวจสอบอินเทอร์เน็ต',
    'service-not-allowed': 'เบราว์เซอร์ไม่อนุญาตให้ใช้บริการรู้จำเสียง',
    'language-not-supported': 'บริการไม่รองรับภาษาที่เลือก',
    'aborted': 'การบันทึกเสียงถูกยกเลิก',
  }

  errorMessage.value =
    messages[event.error] || `เกิดข้อผิดพลาด: ${event.error}`

  isListening.value = false
  scanStep.value = 'error'

  console.error('Speech Recognition Error:', event.error)
}

  recognition.onend = () => {
    isListening.value = false
  }
})

// เริ่มบันทึกเสียง
function startRecording() {
  if (!recognition) return

  transcript.value = ''
  finalTranscript = ''
  interimTranscript.value = ''
  errorMessage.value = ''

  try {
    recognition.start()
    scanStep.value = 'recording'
  } catch (error) {
    errorMessage.value = 'ไม่สามารถเริ่มบันทึกเสียงได้'
    scanStep.value = 'error'
  }
}

// หยุดเสียงและประมวลผล
function stopRecording() {
  if (isListening.value) {
    recognition?.stop()
  }

  isListening.value = false

  if (!transcript.value.trim()) {
    errorMessage.value = 'ไม่ได้ยินเสียงของคุณ กรุณาลองอีกครั้ง'
    scanStep.value = 'error'
    return
  }

  scanStep.value = 'processing'

  processingTimer = setTimeout(() => {
    try {
      parseVoiceMessage(transcript.value)
      scanStep.value = 'preview'
    } catch (error) {
      errorMessage.value = 'ไม่สามารถประมวลผลข้อความได้'
      scanStep.value = 'error'
    }
  }, 1500)
}

// แยกข้อมูลจากข้อความเสียงแบบเบื้องต้น
function parseVoiceMessage(message) {
  const normalized = message.replace(/,/g, '')
  const amountMatch = normalized.match(/\d+(?:\.\d+)?/)

  if (!amountMatch) {
    throw new Error('ไม่พบจำนวนเงิน')
  }

  const amount = Number(amountMatch[0])

  const type =
    /ได้เงินเดือน|ได้รับเงิน|รายรับ|ได้เงิน|รับเงิน/.test(normalized)
      ? 'income'
      : 'expense'

  let category = 'อื่น ๆ'

  if (/ข้าว|อาหาร|กาแฟ|น้ำ|เครื่องดื่ม/.test(normalized)) {
    category = 'อาหาร'
  } else if (/น้ำมัน|รถ|เดินทาง|แท็กซี่|รถเมล์/.test(normalized)) {
    category = 'เดินทาง'
  } else if (/ซื้อ|เสื้อ|รองเท้า|ช้อป/.test(normalized)) {
    category = 'ช้อปปิ้ง'
  } else if (/ค่าไฟ|ค่าน้ำ|ค่าโทรศัพท์|บิล/.test(normalized)) {
    category = 'บิล'
  } else if (/เงินเดือน/.test(normalized)) {
    category = 'เงินเดือน'
  }

  let method = 'เงินสด'

  if (/โอน|พร้อมเพย์|ธนาคาร/.test(normalized)) {
    method = 'โอนเงิน'
  } else if (/บัตรเครดิต/.test(normalized)) {
    method = 'บัตรเครดิต'
  } else if (/วอลเล็ต|wallet/.test(normalized)) {
    method = 'E-Wallet'
  }

  const title = normalized
    .replace(/วันนี้|เมื่อวาน|พรุ่งนี้/g, '')
    .replace(/ด้วยเงินสด|เงินสด|โอนเงิน|ผ่านธนาคาร/g, '')
    .replace(/ได้เงินเดือน|ได้รับเงินเดือน|ได้เงิน|รับเงิน/g, '')
    .replace(/\d+(?:\.\d+)?/g, '')
    .replace(/บาท/g, '')
    .trim()

  resultData.value = {
    type,
    title: title || (type === 'income' ? 'รายรับ' : 'รายการรายจ่าย'),
    amount: amount.toFixed(2),
    category,
    date: new Date().toLocaleDateString('en-CA'),
    time: new Date().toTimeString().slice(0, 5),
    method,
  }
}

// ยกเลิกประมวลผล
function cancelProcessing() {
  clearTimeout(processingTimer)
  processingTimer = null
  transcript.value = ''
  scanStep.value = 'recording'
}

// ลองบันทึกใหม่
function retryRecording() {
  clearTimeout(processingTimer)
  processingTimer = null
  startRecording()
}

// เลือกพิมพ์ข้อความแทน
function manualInput() {
  const message = window.prompt(
    'พิมพ์รายการที่ต้องการบันทึก',
    transcript.value,
  )

  if (message === null) return

  transcript.value = message.trim()

  if (!transcript.value) {
    errorMessage.value = 'กรุณากรอกข้อความ'
    scanStep.value = 'error'
    return
  }

  try {
    parseVoiceMessage(transcript.value)
    scanStep.value = 'preview'
  } catch (error) {
    errorMessage.value = 'กรุณาระบุจำนวนเงินในข้อความ'
    scanStep.value = 'error'
  }
}

// อัดเสียงใหม่จากหน้า Preview
function rescanVoice() {
  startRecording()
}

// บันทึกรายการ
function handleSave(data) {
  try {
    addTransaction(data)

    router.push({
      name: 'transactions',
      query: { saved: 'success' },
    })
  } catch (error) {
    errorMessage.value = 'ไม่สามารถบันทึกรายการได้'
    scanStep.value = 'error'
  }
}

// ย้อนกลับ
function goBack() {
  if (isListening.value) {
    recognition?.stop()
  }

  clearTimeout(processingTimer)
  router.back()
}

onUnmounted(() => {
  clearTimeout(processingTimer)

  if (recognition) {
    recognition.onresult = null
    recognition.onstart = null
    recognition.onerror = null
    recognition.onend = null

    if (isListening.value) {
      recognition.stop()
    }
  }
})
</script>

<template>
  <div class="min-h-screen bg-[#E3F2FD]">

    <!-- Recording Page -->
    <div
      v-if="scanStep === 'recording'"
      class="flex min-h-screen flex-col px-6 py-8"
    >
      <header class="flex items-center gap-4">
        <button
          type="button"
          @click="goBack"
          class="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#90CAF9] bg-white text-3xl font-bold text-[#0D47A1]"
        >
          ‹
        </button>

        <h1 class="text-2xl font-bold text-[#0D47A1]">
          บันทึกด้วยเสียง
        </h1>
      </header>

      <main class="flex flex-1 flex-col items-center justify-center py-12">
        <span class="rounded-full bg-white px-5 py-2 font-bold text-[#0D47A1]">
          {{ isListening ? 'กำลังอัดเสียง' : 'พร้อมบันทึก' }}
        </span>

        <button
          type="button"
          @click="isListening ? stopRecording() : startRecording()"
          class="mt-8 flex h-64 w-64 items-center justify-center rounded-full bg-[#BBDEFB] transition"
        >
          <span
            class="flex h-52 w-52 items-center justify-center rounded-full text-white"
            :class="isListening ? 'bg-red-600' : 'bg-[#2196F3]'"
          >
            <svg
              v-if="!isListening"
              viewBox="0 0 24 24"
              class="h-16 w-16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
            >
              <rect x="9" y="2" width="6" height="13" rx="3" />
              <path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3" />
            </svg>

            <svg
              v-else
              viewBox="0 0 24 24"
              class="h-16 w-16"
              fill="currentColor"
            >
              <rect x="6" y="6" width="12" height="12" rx="2" />
            </svg>
          </span>
        </button>

        <h2 class="mt-5 text-xl font-bold text-[#0D47A1]">
          {{ isListening ? 'แตะเพื่อหยุด' : 'แตะเพื่อเริ่มพูด' }}
        </h2>

        <div
          v-if="transcript"
          class="mt-8 w-full rounded-3xl bg-white p-6 text-center shadow-sm"
        >
          <p class="mb-3 text-sm text-slate-500">
            ข้อความที่ได้ยิน
          </p>

          <p class="text-lg font-bold text-[#0D47A1]">
            {{ transcript }}
          </p>
        </div>
      </main>

      <section class="rounded-3xl bg-white p-6 shadow-sm">
        <p class="mb-4 text-slate-500">ลองพูดว่า</p>

        <button
          v-for="example in examples"
          :key="example"
          type="button"
          @click="transcript = example"
          class="mb-3 block text-left text-base text-[#0D47A1]"
        >
          “{{ example }}”
        </button>
      </section>
    </div>

    <!-- Processing Page -->
    <VoiceProcessing
      v-else-if="scanStep === 'processing'"
      :transcript="transcript"
      @cancel="cancelProcessing"
    />

    <!-- Error Page -->
    <VoiceError
      v-else-if="scanStep === 'error'"
      :message="errorMessage"
      @retry="retryRecording"
      @manual="manualInput"
    />

    <!-- Preview Page -->
    <VoicePreview
      v-else-if="scanStep === 'preview'"
      v-model="resultData"
      :transcript="transcript"
      @rescan="rescanVoice"
      @cancel="goBack"
      @save="handleSave"
    />

  </div>
</template>
