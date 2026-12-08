<script setup>
import { ref, watch, computed } from 'vue'

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  category: {
    type: Object,
    default: null,
  },
  defaultType: {
    type: String,
    default: 'expense',
  },
  colorOptions: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['close', 'save', 'delete'])

const formName = ref('')
const formColor = ref(props.colorOptions[0] || '#0D47A1')
const formType = ref(props.defaultType)

const isEditing = computed(() => props.category !== null)

watch(
  () => props.show,
  (isOpen) => {
    if (!isOpen) return
    if (props.category) {
      formName.value = props.category.name
      formColor.value = props.category.color
      formType.value = props.category.type
    } else {
      formName.value = ''
      formColor.value = props.colorOptions[0] || '#0D47A1'
      formType.value = props.defaultType
    }
  }
)

function handleSave() {
  const trimmedName = formName.value.trim()
  if (!trimmedName) return

  emit('save', {
    id: props.category?.id ?? null,
    name: trimmedName,
    color: formColor.value,
    type: formType.value,
  })
}
</script>

<template>
  <div
    v-if="show"
    class="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center"
    @click.self="$emit('close')"
  >
    <div
      class="w-full max-w-[390px] bg-white rounded-t-[20px] sm:rounded-[20px] p-5 flex flex-col gap-4 shadow-xl"
    >
      <div class="flex items-center justify-between">
        <h2 class="text-[18px] font-bold text-[#0D47A1]">
          {{ isEditing ? 'แก้ไขหมวดหมู่' : 'สร้างหมวดหมู่' }}
        </h2>
        <button
          type="button"
          class="w-8 h-8 rounded-full bg-[#E3F2FD] text-[#0D47A1] font-semibold flex items-center justify-center cursor-pointer"
          @click="$emit('close')"
        >
          ✕
        </button>
      </div>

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
          placeholder="เช่น กาแฟ, ค่าเดินทาง"
          class="w-full h-11 px-3 rounded-[12px] border border-[#90CAF9] text-[14px] text-[#0D47A1] focus:outline-none focus:border-[#0D47A1]"
          @keyup.enter="handleSave"
        />
      </div>

      <!-- Color Picker -->
      <div class="flex flex-col gap-2">
        <label class="text-[13px] font-semibold text-[#0D47A1]">
          สีหมวดหมู่
        </label>
        <div class="flex flex-wrap gap-2.5">
          <button
            v-for="color in colorOptions"
            :key="color"
            type="button"
            class="w-9 h-9 rounded-[10px] cursor-pointer transition-transform"
            :class="
              formColor === color
                ? 'ring-2 ring-offset-2 ring-[#0D47A1] scale-105'
                : ''
            "
            :style="{ backgroundColor: color }"
            @click="formColor = color"
          />
        </div>
      </div>

      <!-- Actions -->
      <div class="flex gap-2 pt-2">
        <button
          v-if="isEditing"
          type="button"
          class="h-11 px-4 rounded-[12px] border border-[#EF5350] text-[#EF5350] text-[14px] font-semibold cursor-pointer"
          @click="$emit('delete', category.id)"
        >
          ลบ
        </button>
        <button
          type="button"
          class="flex-1 h-11 bg-[#0D47A1] text-white rounded-[12px] text-[14px] font-semibold cursor-pointer disabled:opacity-50"
          :disabled="!formName.trim()"
          @click="handleSave"
        >
          บันทึก
        </button>
      </div>
    </div>
  </div>
</template>
