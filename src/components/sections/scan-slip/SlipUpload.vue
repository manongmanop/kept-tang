<script setup>
    import { ref } from 'vue'
const emit = defineEmits(['select'])

const fileInput = ref(null)
const isDragging = ref(false)
const errorMessage = ref('')

const MAX_FILE_SIZE = 10 * 1024 * 1024

function openFilePicker() {
    fileInput.value?.click()
}

function handleFile(file) {
    errorMessage.value = ''
    
    if (!file) return

    if (!file.type.startWith('image/')) {
        errorMessage.value = 'กรุณาเลือกไฟล์รูปภาพเท่านั้น'
        return
    }

    if (file.size > MAX_FILE_SIZE){
        errorMessage.value = 'ขนาดไฟล์ต้องไม่เกิน 10 MB'
        return
    }

    emit('select', file)
}

function handleFileChange(event) {
  const file = event.target.files?.[0]

  if (!file) return

  emit('select', file)
  event.target.value = ''
}

function handleDrop(event) {
    isDragging.value = false

    const file = event.dataTransfer.files?.[0]
    handleFile(file)
}
</script>

<template>
    <div class="space-y-4">
        <button
            type="button"
            @click="openFilePicker"
            @dragover.prevent="isDragging = true"
            @dragleave.prevent="isDragging = false"
            @drop.prevent="handleDrop"
            class="flex w-full flex-col items-center justify-center
             rounded-3xl border-2 border-dashed
             px-6 py-12 text-center transition"
            :class="isDragging
            ? 'border-primary bg-blue-50'
            : 'border-[#90CAF9] bg-[#F5FAFF] hover:bg-[#E3F2FD]'"
            >

            <!-- Upload Icon -->
             <div class="mb-5 flex h-20 w-20 items-center
                        justify-center rounded-full bg-[#E3F2FD]">
                    <svg
                    class="h-10 w-10 text-[#2196F3]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    >
                    <path d=" M12 16V4m-5 5 5-5 5 5" />
                    <path d="M20 16.5v2A1.5 1.5 0 0 1 18.5 20h-13A1.5 1.5 0 0 1 4 18.5v-2"/>
                    </svg>
                    </div>
                <h3 class="text-lg font-bold text-[#0D47A1]">
                    อัปโหลดรูปภาพสลิป
                </h3>

                <p class="mt-2 text-sm text-slate-500">
                    เลือกรูปภาพจากอุปกรณ์ของคุณ
                </p>

                <span
                class="mt-5 rounded-xl bg-[#2196F3] px-6 py-3
                text-sm font-semibold text-white"
                >
                เลือกรูปภาพ
                </span>
                <p class="mt-4 text-xs text-slate-400">
                รองรับ JPG, PNG และ WEBP ขนาดไม่เกิน 10 MB
                </p>
        </button>

        <!-- Hidden Input -->
    <input
      ref="fileInput"
      type="file"
      accept="image/jpeg,image/png,image/webp"
      capture="environment"
      class="hidden"
      @change="handleFileChange"
    />

     <!-- Error -->
    <p
      v-if="errorMessage"
      class="rounded-xl bg-red-50 px-4 py-3
             text-sm text-red-600"
    >
      {{ errorMessage }}
    </p>
    </div>
</template>