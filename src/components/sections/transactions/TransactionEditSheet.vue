<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  transaction: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close', 'save'])

const formTitle = ref('')
const formAmount = ref('')
const formCategory = ref('อาหาร')
const formMethod = ref('เงินสด')
const formNote = ref('')

const categories = ['อาหาร', 'เดินทาง', 'ช้อปปิ้ง', 'บิล', 'อื่น ๆ', 'เงินเดือน']
const methods = ['เงินสด', 'โอนเงิน', 'บัตรเครดิต', 'E-Wallet']

watch(
  () => props.show,
  (isOpen) => {
    if (!isOpen || !props.transaction) return
    formTitle.value = props.transaction.title
    formAmount.value = String(props.transaction.amount)
    formCategory.value = props.transaction.category
    formMethod.value = props.transaction.method
    formNote.value = props.transaction.note || ''
  }
)

function handleSave() {
  const numAmount = Number(String(formAmount.value).replace(/,/g, '')) || 0
  if (!formTitle.value.trim() || numAmount <= 0 || !props.transaction) return

  emit('save', {
    id: props.transaction.id,
    title: formTitle.value.trim(),
    amount: numAmount,
    category: formCategory.value,
    method: formMethod.value,
    note: formNote.value.trim(),
  })
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="show && transaction"
      class="fixed inset-0 z-[55] bg-black/40 flex items-end justify-center"
      @click.self="$emit('close')"
    >
      <div
        class="w-full max-w-[390px] bg-white rounded-t-[24px] px-5 pt-3 pb-7 flex flex-col gap-4 shadow-xl"
      >
        <div class="w-10 h-1 bg-[#90CAF9] rounded-full mx-auto" />

        <h2 class="text-[18px] font-bold text-[#0D47A1]">แก้ไขรายการ</h2>

        <div class="flex flex-col gap-1.5">
          <label class="text-[13px] font-bold text-[#0D47A1]">ชื่อรายการ</label>
          <input
            v-model="formTitle"
            type="text"
            class="w-full h-11 px-3.5 rounded-[12px] border border-[#90CAF9] text-[14px] text-[#0D47A1] focus:outline-none focus:border-[#2196F3]"
          />
        </div>

        <div class="flex flex-col gap-1.5">
          <label class="text-[13px] font-bold text-[#0D47A1]">จำนวนเงิน (฿)</label>
          <input
            v-model="formAmount"
            type="text"
            inputmode="decimal"
            class="w-full h-11 px-3.5 rounded-[12px] border border-[#90CAF9] text-[14px] text-[#0D47A1] focus:outline-none focus:border-[#2196F3]"
          />
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="flex flex-col gap-1.5">
            <label class="text-[13px] font-bold text-[#0D47A1]">หมวดหมู่</label>
            <select
              v-model="formCategory"
              class="h-11 px-3 rounded-[12px] border border-[#90CAF9] bg-white text-[14px] text-[#0D47A1] focus:outline-none"
            >
              <option v-for="cat in categories" :key="cat" :value="cat">
                {{ cat }}
              </option>
            </select>
          </div>
          <div class="flex flex-col gap-1.5">
            <label class="text-[13px] font-bold text-[#0D47A1]">วิธีชำระเงิน</label>
            <select
              v-model="formMethod"
              class="h-11 px-3 rounded-[12px] border border-[#90CAF9] bg-white text-[14px] text-[#0D47A1] focus:outline-none"
            >
              <option v-for="m in methods" :key="m" :value="m">
                {{ m }}
              </option>
            </select>
          </div>
        </div>

        <div class="flex flex-col gap-1.5">
          <label class="text-[13px] font-bold text-[#0D47A1]">โน้ต</label>
          <input
            v-model="formNote"
            type="text"
            placeholder="เพิ่มโน้ต..."
            class="w-full h-11 px-3.5 rounded-[12px] border border-[#90CAF9] text-[14px] text-[#0D47A1] focus:outline-none focus:border-[#2196F3]"
          />
        </div>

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
            class="h-12 rounded-[12px] bg-[#0D47A1] text-white text-[14px] font-semibold cursor-pointer"
            @click="handleSave"
          >
            บันทึก
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
