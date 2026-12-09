<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  category: {
    type: Object,
    default: null,
  },
  colorOptions: {
    type: Array,
    default: () => ['#7E57C2', '#0D47A1', '#F28C28', '#26A69A', '#90CAF9'],
  },
  iconOptions: {
    type: Array,
    default: () => ['utensils', 'car', 'shopping', 'receipt', 'coffee', 'paw'],
  },
})

const emit = defineEmits(['close', 'save', 'request-delete'])

const formName = ref('')
const formIcon = ref(props.iconOptions[0])
const formColor = ref(props.colorOptions[0])

watch(
  () => props.show,
  (isOpen) => {
    if (!isOpen || !props.category) return
    formName.value = props.category.name
    formIcon.value = props.category.icon || props.iconOptions[0]
    formColor.value = props.category.color
  }
)

function handleSave() {
  const trimmedName = formName.value.trim()
  if (!trimmedName || !props.category) return

  emit('save', {
    id: props.category.id,
    name: trimmedName,
    icon: formIcon.value,
    color: formColor.value,
  })
}
</script>

<template>
  <div
    v-if="show && category"
    class="fixed inset-0 z-50 bg-black/40 flex items-end justify-center"
    @click.self="$emit('close')"
  >
    <div
      class="w-full max-w-[390px] bg-white rounded-t-[24px] px-5 pt-3 pb-7 flex flex-col gap-4 shadow-xl"
    >
      <!-- Drag Handle -->
      <div class="w-10 h-1 bg-[#90CAF9] rounded-full mx-auto" />

      <h2 class="text-[18px] font-bold text-[#0D47A1]">
        แก้ไขหมวดหมู่
      </h2>

      <!-- Name Input -->
      <div class="flex flex-col gap-1.5">
        <label class="text-[13px] font-semibold text-[#0D47A1]">
          ชื่อหมวดหมู่
        </label>
        <input
          v-model="formName"
          type="text"
          class="w-full h-11 px-3.5 rounded-[12px] border border-[#90CAF9] text-[14px] text-[#0D47A1] focus:outline-none focus:border-[#2196F3]"
          @keyup.enter="handleSave"
        />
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
          class="h-12 rounded-[12px] border border-[#EF9A9A] bg-white text-[#C62828] text-[14px] font-semibold cursor-pointer"
          @click="$emit('request-delete', category)"
        >
          ลบหมวดหมู่
        </button>
        <button
          type="button"
          class="h-12 rounded-[12px] bg-[#0D47A1] text-white text-[14px] font-semibold cursor-pointer disabled:opacity-50"
          :disabled="!formName.trim()"
          @click="handleSave"
        >
          บันทึก
        </button>
      </div>
    </div>
  </div>
</template>
