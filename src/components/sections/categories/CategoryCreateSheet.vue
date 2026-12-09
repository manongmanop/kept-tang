<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  defaultType: {
    type: String,
    default: 'expense',
  },
  colorOptions: {
    type: Array,
    default: () => ['#2196F3', '#0D47A1', '#F28C28', '#26A69A', '#7E57C2'],
  },
  iconOptions: {
    type: Array,
    default: () => ['utensils', 'car', 'shopping', 'receipt', 'coffee', 'paw'],
  },
})

const emit = defineEmits(['close', 'create'])

const formType = ref(props.defaultType)
const formName = ref('')
const formIcon = ref(props.iconOptions[0])
const formColor = ref(props.colorOptions[0])

watch(
  () => props.show,
  (isOpen) => {
    if (!isOpen) return
    formType.value = props.defaultType
    formName.value = ''
    formIcon.value = props.iconOptions[0]
    formColor.value = props.colorOptions[0]
  }
)

function handleCreate() {
  const trimmedName = formName.value.trim()
  if (!trimmedName) return

  emit('create', {
    name: trimmedName,
    type: formType.value,
    icon: formIcon.value,
    color: formColor.value,
  })
}
</script>

<template>
  <div
    v-if="show"
    class="fixed inset-0 z-50 bg-black/40 flex items-end justify-center"
    @click.self="$emit('close')"
  >
    <div
      class="w-full max-w-[390px] bg-white rounded-t-[24px] px-5 pt-3 pb-7 flex flex-col gap-4 shadow-xl"
    >
      <!-- Drag Handle -->
      <div class="w-10 h-1 bg-[#90CAF9] rounded-full mx-auto" />

      <h2 class="text-[18px] font-bold text-[#0D47A1]">
        สร้างหมวดหมู่ใหม่
      </h2>

      <!-- Type Selector -->
      <div class="bg-[#E3F2FD] rounded-[12px] p-1 grid grid-cols-2">
        <button
          type="button"
          class="h-10 rounded-[10px] text-[14px] font-semibold transition-colors cursor-pointer"
          :class="
            formType === 'expense'
              ? 'bg-[#0D47A1] text-white'
              : 'text-[#0D47A1]'
          "
          @click="formType = 'expense'"
        >
          รายจ่าย
        </button>
        <button
          type="button"
          class="h-10 rounded-[10px] text-[14px] font-semibold transition-colors cursor-pointer"
          :class="
            formType === 'income'
              ? 'bg-[#0D47A1] text-white'
              : 'text-[#0D47A1]'
          "
          @click="formType = 'income'"
        >
          รายรับ
        </button>
      </div>

      <!-- Name Input -->
      <div class="flex flex-col gap-1.5">
        <label class="text-[13px] font-semibold text-[#0D47A1]">
          ชื่อหมวดหมู่
        </label>
        <input
          v-model="formName"
          type="text"
          placeholder="เช่น ค่าเลี้ยงสัตว์"
          class="w-full h-11 px-3.5 rounded-[12px] border border-[#2196F3] text-[14px] text-[#0D47A1] placeholder:text-[#78909C] focus:outline-none focus:ring-2 focus:ring-[#2196F3]/30"
          @keyup.enter="handleCreate"
        />
        <span class="text-[12px] text-[#546E7A]">
          ต้องใส่ชื่อก่อนจึงจะสร้างได้
        </span>
      </div>

      <!-- Icon Picker -->
      <div class="flex flex-col gap-2">
        <label class="text-[13px] font-semibold text-[#0D47A1]">
          ไอคอน
        </label>
        <div class="grid grid-cols-6 gap-2">
          <button
            v-for="icon in iconOptions"
            :key="icon"
            type="button"
            class="h-11 rounded-[12px] cursor-pointer transition-colors"
            :class="
              formIcon === icon
                ? 'bg-[#0D47A1]'
                : 'bg-[#E3F2FD]'
            "
            @click="formIcon = icon"
          />
        </div>
      </div>

      <!-- Color Picker -->
      <div class="flex flex-col gap-2">
        <label class="text-[13px] font-semibold text-[#0D47A1]">
          สี
        </label>
        <div class="flex items-center gap-3">
          <button
            v-for="color in colorOptions"
            :key="color"
            type="button"
            class="w-10 h-10 rounded-full cursor-pointer transition-transform"
            :class="
              formColor === color
                ? 'ring-2 ring-offset-2 ring-[#2196F3] scale-105'
                : ''
            "
            :style="{ backgroundColor: color }"
            @click="formColor = color"
          />
        </div>
      </div>

      <!-- Actions -->
      <div class="grid grid-cols-2 gap-3 pt-2">
        <button
          type="button"
          class="h-12 rounded-[12px] border border-[#90CAF9] bg-white text-[#0D47A1] text-[14px] font-semibold cursor-pointer"
          @click="$emit('close')"
        >
          ยกเลิก
        </button>
        <button
          type="button"
          class="h-12 rounded-[12px] text-white text-[14px] font-semibold cursor-pointer transition-colors"
          :class="
            formName.trim()
              ? 'bg-[#0D47A1]'
              : 'bg-[#8FAAD6] cursor-not-allowed'
          "
          :disabled="!formName.trim()"
          @click="handleCreate"
        >
          สร้างหมวดหมู่
        </button>
      </div>
    </div>
  </div>
</template>
