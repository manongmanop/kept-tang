<script setup>
import { ref, computed, watch } from 'vue'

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

defineEmits(['back', 'confirm'])

const confirmText = ref('')
const understood = ref(false)

watch(
  () => props.show,
  (isOpen) => {
    if (isOpen) {
      confirmText.value = ''
      understood.value = false
    }
  }
)

const isNameMatched = computed(
  () => props.account && confirmText.value.trim() === props.account.name
)

const canConfirm = computed(() => isNameMatched.value && understood.value)
</script>

<template>
  <Teleport to="body">
    <div
      v-if="show && account"
      class="fixed inset-0 z-[60] bg-black/40 flex items-center justify-center px-5"
      @click.self="$emit('back')"
    >
      <div
        class="w-full max-w-[330px] bg-white rounded-[20px] p-5 flex flex-col gap-3.5 shadow-xl"
      >
        <div>
          <span
            class="inline-block px-3 py-1 rounded-full bg-[#FFEBEE] text-[#C62828] text-[11px] font-bold"
          >
            ขั้นตอนสุดท้าย
          </span>
        </div>

        <h2 class="text-[18px] font-bold text-[#0D47A1]">
          ลบบัญชีและ {{ account.itemCount || 14 }} รายการถาวร
        </h2>

        <p class="text-[13px] text-[#0D47A1] leading-relaxed">
          ยอดรวมจะลดลง
          <span class="font-bold">
            ฿{{ Number(account.balance || 0).toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
          </span>
          เหลือ <span class="font-bold">฿62,300.00</span> และ
          <span class="font-bold">ย้อนกลับไม่ได้</span>
        </p>

        <div class="flex flex-col gap-1.5">
          <label class="text-[12px] font-bold text-[#0D47A1]">
            พิมพ์ “{{ account.name }}” เพื่อยืนยัน
          </label>
          <input
            v-model="confirmText"
            type="text"
            class="w-full h-11 px-3.5 rounded-[12px] border text-[14px] text-[#0D47A1] focus:outline-none"
            :class="
              isNameMatched ? 'border-[#2E7D32]' : 'border-[#C62828]'
            "
          />
          <span
            v-if="isNameMatched"
            class="text-[12px] text-[#2E7D32] font-semibold"
          >
            ✓ ตรงกับชื่อบัญชีแล้ว
          </span>
          <span v-else class="text-[12px] text-[#C62828]">
            ยังไม่ตรงกับชื่อบัญชี
          </span>
        </div>

        <label class="flex items-start gap-2.5 cursor-pointer pt-1">
          <input
            v-model="understood"
            type="checkbox"
            class="mt-0.5 w-5 h-5 accent-[#2196F3] rounded cursor-pointer"
          />
          <span class="text-[13px] text-[#0D47A1] leading-snug">
            ฉันเข้าใจว่ารายการทั้งหมดของบัญชีนี้จะถูกลบถาวร
          </span>
        </label>

        <div class="flex flex-col gap-2.5 pt-1">
          <button
            type="button"
            class="w-full h-12 rounded-[12px] text-white text-[14px] font-semibold transition-colors cursor-pointer"
            :class="
              canConfirm
                ? 'bg-[#C62828]'
                : 'bg-[#E59A9A] cursor-not-allowed'
            "
            :disabled="!canConfirm"
            @click="$emit('confirm', account.id)"
          >
            ลบบัญชีถาวร
          </button>
          <button
            type="button"
            class="w-full h-12 rounded-[12px] border border-[#90CAF9] bg-white text-[#0D47A1] text-[14px] font-semibold cursor-pointer"
            @click="$emit('back')"
          >
            ย้อนกลับ
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
