<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  account: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close', 'continue'])

const deleteMode = ref('transfer')

watch(
  () => props.show,
  (isOpen) => {
    if (isOpen) deleteMode.value = 'transfer'
  }
)
</script>

<template>
  <Teleport to="body">
    <div
      v-if="show && account"
      class="fixed inset-0 z-50 bg-black/40 flex items-center justify-center px-5"
      @click.self="$emit('close')"
    >
      <div
        class="w-full max-w-[330px] bg-white rounded-[20px] p-5 flex flex-col gap-4 shadow-xl"
      >
        <div class="flex flex-col gap-1.5">
          <h2 class="text-[18px] font-bold text-[#0D47A1]">
            ลบบัญชี “{{ account.name }}”?
          </h2>
          <p class="text-[13px] text-[#4A6580] leading-relaxed">
            บัญชี {{ account.bankLabel || 'ไทยพาณิชย์' }} ••{{ account.last4 || '7730' }} มี
            {{ account.itemCount || 14 }} รายการ และยอดคงเหลือ
            <span class="font-bold text-[#0D47A1]">
              ฿{{ Number(account.balance || 0).toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
            </span>
            เลือกว่าจะจัดการอย่างไร
          </p>
        </div>

        <div class="flex flex-col gap-3">
          <label class="flex items-start gap-3 cursor-pointer">
            <input
              v-model="deleteMode"
              type="radio"
              value="transfer"
              class="mt-0.5 w-5 h-5 accent-[#2196F3] cursor-pointer"
            />
            <div class="flex flex-col">
              <span class="text-[14px] font-bold text-[#0D47A1]">
                ย้ายไปบัญชี กสิกรไทย ••4821 <span class="font-normal">(แนะนำ)</span>
              </span>
              <span class="text-[12px] text-[#546E7A]">
                ยอดรวม ฿84,250 ไม่เปลี่ยน
              </span>
            </div>
          </label>

          <label class="flex items-start gap-3 cursor-pointer">
            <input
              v-model="deleteMode"
              type="radio"
              value="soft_delete"
              class="mt-0.5 w-5 h-5 accent-[#2196F3] cursor-pointer"
            />
            <div class="flex flex-col">
              <span class="text-[14px] font-bold text-[#0D47A1]">
                ซ่อนบัญชีแทนการลบ
              </span>
              <span class="text-[12px] text-[#546E7A]">
                เก็บประวัติไว้ แต่ไม่นับในยอดรวม
              </span>
            </div>
          </label>

          <label class="flex items-start gap-3 cursor-pointer">
            <input
              v-model="deleteMode"
              type="radio"
              value="permanent"
              class="mt-0.5 w-5 h-5 accent-[#2196F3] cursor-pointer"
            />
            <div class="flex flex-col">
              <span class="text-[14px] font-bold text-[#0D47A1]">
                ลบบัญชีและ {{ account.itemCount || 14 }} รายการ
              </span>
              <span class="text-[12px] text-[#C62828]">
                ยอดรวมจะเหลือ ฿62,300 ย้อนกลับไม่ได้ · ต้องยืนยันอีกครั้ง
              </span>
            </div>
          </label>
        </div>

        <div class="flex flex-col gap-2.5 pt-1">
          <button
            type="button"
            class="w-full h-12 rounded-[12px] bg-[#0D47A1] text-white text-[14px] font-semibold cursor-pointer"
            @click="$emit('continue', deleteMode)"
          >
            ดำเนินการต่อ
          </button>
          <button
            type="button"
            class="w-full h-12 rounded-[12px] border border-[#90CAF9] bg-white text-[#0D47A1] text-[14px] font-semibold cursor-pointer"
            @click="$emit('close')"
          >
            ยกเลิก
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
