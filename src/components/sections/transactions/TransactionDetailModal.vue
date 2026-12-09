<script setup>
defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  transaction: {
    type: Object,
    default: null,
  },
})

defineEmits(['close', 'edit', 'delete'])

function formatAmount(t) {
  if (!t) return ''
  const prefix = t.type === 'income' ? '+' : '-'
  return `${prefix}฿${Number(t.amount).toLocaleString('en-US', {
    minimumFractionDigits: 2,
  })}`
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="show && transaction"
      class="fixed inset-0 z-50 bg-[#E3F2FD] text-[#0D47A1] flex justify-center overflow-y-auto"
    >
      <div class="w-full max-w-[390px] min-h-screen flex flex-col">
        <!-- Header -->
        <header class="flex items-center gap-2 px-3 pt-4 pb-2 h-[68px]">
          <button
            type="button"
            aria-label="ย้อนกลับ"
            class="w-11 h-11 bg-white border border-[#90CAF9] rounded-[12px] flex items-center justify-center text-[20px] font-semibold text-[#0D47A1] cursor-pointer"
            @click="$emit('close')"
          >
            ‹
          </button>
          <h1 class="flex-1 text-[20px] font-bold text-[#0D47A1]">
            รายละเอียดรายการ
          </h1>
        </header>

        <!-- Content -->
        <main class="flex-1 flex flex-col gap-3.5 px-4 py-2">
          <!-- Summary Card -->
          <section
            class="bg-white border border-[#D3E6F8] rounded-[16px] p-5 flex flex-col items-center gap-2 shadow-[0_1px_3px_0_rgba(13,71,161,0.08)]"
          >
            <div class="w-14 h-14 rounded-[16px] bg-[#E3F2FD]" />
            <div class="text-[14px] text-[#4A6580] mt-1">
              {{ transaction.title }}
            </div>
            <div
              class="text-[32px] font-bold leading-tight"
              :class="
                transaction.type === 'income'
                  ? 'text-[#2E7D32]'
                  : 'text-[#C62828]'
              "
            >
              {{ formatAmount(transaction) }}
            </div>
            <span
              class="px-3.5 py-1 rounded-full bg-[#E3F2FD] text-[12px] font-semibold text-[#0D47A1]"
            >
              {{ transaction.type === 'income' ? 'รายรับ' : 'รายจ่าย' }}
            </span>
          </section>

          <!-- Details Card -->
          <section
            class="bg-white border border-[#D3E6F8] rounded-[16px] px-4 py-1 shadow-[0_1px_3px_0_rgba(13,71,161,0.08)]"
          >
            <div
              class="flex items-center justify-between py-3.5 border-b border-[#E3F2FD] text-[14px]"
            >
              <span class="text-[#4A6580]">หมวดหมู่</span>
              <span class="font-bold text-[#0D47A1]">
                {{ transaction.category }}
              </span>
            </div>
            <div
              class="flex items-center justify-between py-3.5 border-b border-[#E3F2FD] text-[14px]"
            >
              <span class="text-[#4A6580]">วันที่และเวลา</span>
              <span class="font-bold text-[#0D47A1]">
                {{ transaction.dateLabel }} · {{ transaction.time }} น.
              </span>
            </div>
            <div
              class="flex items-center justify-between py-3.5 border-b border-[#E3F2FD] text-[14px]"
            >
              <span class="text-[#4A6580]">วิธีชำระเงิน</span>
              <span class="font-bold text-[#0D47A1]">
                {{ transaction.method }}
              </span>
            </div>
            <div
              class="flex items-center justify-between py-3.5 border-b border-[#E3F2FD] text-[14px]"
            >
              <span class="text-[#4A6580]">บันทึกจาก</span>
              <span class="font-bold text-[#0D47A1]">
                {{ transaction.source || 'กรอกเอง' }}
              </span>
            </div>
            <div class="flex items-center justify-between py-3.5 text-[14px]">
              <span class="text-[#4A6580]">โน้ต</span>
              <span class="font-bold text-[#0D47A1]">
                {{ transaction.note || '-' }}
              </span>
            </div>
          </section>

          <!-- Attachment Card -->
          <section
            class="bg-white border border-[#D3E6F8] rounded-[16px] p-3.5 flex items-center gap-3 shadow-[0_1px_3px_0_rgba(13,71,161,0.08)]"
          >
            <div class="w-11 h-11 rounded-[12px] bg-[#E3F2FD] shrink-0" />
            <div class="flex-1 min-w-0">
              <div class="text-[14px] font-bold text-[#0D47A1]">
                {{ transaction.attachment || 'ไม่มีไฟล์แนบ' }}
              </div>
              <div class="text-[12px] text-[#4A6580]">
                เพิ่มสลิปหรือใบเสร็จได้
              </div>
            </div>
            <button
              type="button"
              class="px-3.5 py-2 rounded-[10px] border border-[#90CAF9] bg-white text-[13px] font-semibold text-[#0D47A1] cursor-pointer"
              @click="$emit('edit', transaction)"
            >
              แนบ
            </button>
          </section>
        </main>

        <!-- Bottom Actions -->
        <footer class="px-4 pt-3 pb-8 grid grid-cols-2 gap-3">
          <button
            type="button"
            class="h-12 rounded-[12px] border border-[#EF9A9A] bg-white text-[#C62828] text-[14px] font-semibold cursor-pointer"
            @click="$emit('delete', transaction)"
          >
            ลบรายการ
          </button>
          <button
            type="button"
            class="h-12 rounded-[12px] bg-[#0D47A1] text-white text-[14px] font-semibold cursor-pointer"
            @click="$emit('edit', transaction)"
          >
            แก้ไข
          </button>
        </footer>
      </div>
    </div>
  </Teleport>
</template>
