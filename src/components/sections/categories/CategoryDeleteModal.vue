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
})

const emit = defineEmits(['close', 'confirm'])

const deleteAction = ref('reassign')

watch(
  () => props.show,
  (isOpen) => {
    if (isOpen) {
      deleteAction.value = 'reassign'
    }
  }
)

function handleConfirm() {
  if (!props.category) return
  emit('confirm', {
    id: props.category.id,
    action: deleteAction.value,
  })
}
</script>

<template>
  <div
    v-if="show && category"
    class="fixed inset-0 z-50 bg-black/40 flex items-center justify-center px-5"
    @click.self="$emit('close')"
  >
    <div
      class="w-full max-w-[330px] bg-white rounded-[20px] p-5 flex flex-col gap-4 shadow-xl"
    >
      <div class="flex flex-col gap-1.5">
        <h2 class="text-[18px] font-bold text-[#0D47A1]">
          ลบหมวดหมู่ “{{ category.name }}”?
        </h2>
        <p class="text-[13px] text-[#0D47A1]/80">
          มี {{ category.itemCount }} รายการในหมวดนี้ เลือกว่าจะจัดการอย่างไร
        </p>
      </div>

      <!-- Options -->
      <div class="flex flex-col gap-3">
        <!-- Option 1: Reassign -->
        <label class="flex items-start gap-3 cursor-pointer">
          <input
            v-model="deleteAction"
            type="radio"
            value="reassign"
            class="mt-0.5 w-5 h-5 accent-[#2196F3] cursor-pointer"
          />
          <div class="flex flex-col">
            <span class="text-[14px] font-bold text-[#0D47A1]">
              ย้ายไปหมวด “อื่น ๆ” <span class="font-normal">(แนะนำ)</span>
            </span>
            <span class="text-[12px] text-[#546E7A]">
              ยอดรวมและงบของคุณไม่เปลี่ยน
            </span>
          </div>
        </label>

        <!-- Option 2: Delete items -->
        <label class="flex items-start gap-3 cursor-pointer">
          <input
            v-model="deleteAction"
            type="radio"
            value="delete_items"
            class="mt-0.5 w-5 h-5 accent-[#2196F3] cursor-pointer"
          />
          <div class="flex flex-col">
            <span class="text-[14px] font-bold text-[#0D47A1]">
              ลบ {{ category.itemCount }} รายการด้วย
            </span>
            <span class="text-[12px] text-[#D32F2F]">
              ยอดคงเหลือจะถูกคำนวณใหม่ ย้อนกลับไม่ได้
            </span>
          </div>
        </label>
      </div>

      <!-- Actions -->
      <div class="flex flex-col gap-2.5 pt-1">
        <button
          type="button"
          class="w-full h-11 rounded-[12px] bg-[#D32F2F] text-white text-[14px] font-semibold cursor-pointer"
          @click="handleConfirm"
        >
          ลบหมวดหมู่
        </button>
        <button
          type="button"
          class="w-full h-11 rounded-[12px] border border-[#90CAF9] bg-white text-[#0D47A1] text-[14px] font-semibold cursor-pointer"
          @click="$emit('close')"
        >
          ยกเลิก
        </button>
      </div>
    </div>
  </div>
</template>
