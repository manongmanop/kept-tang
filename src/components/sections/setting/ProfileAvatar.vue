
<script setup>
import { ref, watch, onUnmounted } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  name: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:modelValue'])

const fileInput = ref(null)
const previewUrl = ref('')

function openFilePicker() {
  fileInput.value?.click()
}

function handleFileChange(event) {
  const file = event.target.files?.[0]

  if (!file) return

  const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/webp',
  ]

  if (!allowedTypes.includes(file.type)) {
    alert('กรุณาเลือกไฟล์ JPG, PNG หรือ WEBP')
    event.target.value = ''
    return
  }

  if (file.size > 5 * 1024 * 1024) {
    alert('รูปภาพต้องมีขนาดไม่เกิน 5 MB')
    event.target.value = ''
    return
  }

  const reader = new FileReader()

  reader.onload = () => {
    emit('update:modelValue', reader.result)
  }

  reader.onerror = () => {
    alert('ไม่สามารถอ่านไฟล์รูปภาพได้')
  }

  reader.readAsDataURL(file)
}

watch(
  () => props.modelValue,
  (value) => {
    previewUrl.value = value || ''
  },
  { immediate: true },
)

onUnmounted(() => {
  previewUrl.value = ''
})
</script>

<template>
  <section
    class="flex flex-col items-center rounded-3xl
    bg-white px-5 py-8 shadow-sm"
  >
    <div
      class="flex h-44 w-44 items-center justify-center
      overflow-hidden rounded-full bg-[#90CAF9]"
    >
      <img
        v-if="previewUrl"
        :src="previewUrl"
        alt="Profile preview"
        class="h-full w-full object-cover"
      />

      <span
        v-else
        class="text-6xl font-bold text-[#0D47A1]"
      >
        {{ name?.charAt(0) || '?' }}
      </span>
    </div>

    <input
      ref="fileInput"
      type="file"
      accept="image/jpeg,image/png,image/webp"
      class="hidden"
      @change="handleFileChange"
    />

    <button
      type="button"
      @click="openFilePicker"
      class="mt-6 rounded-2xl border border-[#90CAF9]
      px-6 py-3 font-bold text-[#0D47A1]
      transition hover:bg-[#E3F2FD]"
    >
      เปลี่ยนรูปโปรไฟล์
    </button>

    <p class="mt-2 text-xs text-slate-400">
      JPG, PNG หรือ WEBP ขนาดไม่เกิน 5 MB
    </p>
  </section>
</template>
