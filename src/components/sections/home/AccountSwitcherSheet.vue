<script setup>
defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  accounts: {
    type: Array,
    required: true,
  },
  selectedAccountId: {
    type: String,
    required: true,
  },
})

defineEmits(['close', 'select', 'add-account', 'manage-accounts'])
</script>

<template>
  <Teleport to="body">
    <div
      v-if="show"
      class="fixed inset-0 z-50 bg-black/40 flex items-end justify-center"
      @click.self="$emit('close')"
    >
      <div
        class="w-full max-w-[390px] bg-white rounded-t-[24px] px-4 pt-3 pb-7 flex flex-col gap-3 shadow-xl max-h-[85vh] overflow-y-auto"
      >
        <div class="w-10 h-1 bg-[#90CAF9] rounded-full mx-auto" />

        <div class="flex items-center justify-between px-1">
          <h2 class="text-[18px] font-bold text-[#0D47A1]">เลือกบัญชี</h2>
          <span class="text-[13px] text-[#546E7A]">
            รวม {{ accounts.length - 1 }} บัญชี
          </span>
        </div>

        <div class="flex flex-col gap-2.5">
          <button
            v-for="acc in accounts"
            :key="acc.id"
            type="button"
            class="w-full rounded-[16px] p-3 flex items-center gap-3 text-left transition-colors cursor-pointer border"
            :class="
              selectedAccountId === acc.id
                ? 'border-[#2196F3] bg-[#F5FAFF]'
                : 'border-[#E3F2FD] bg-[#F8FBFF]'
            "
            @click="$emit('select', acc.id)"
          >
            <div
              class="w-11 h-11 rounded-[12px] shrink-0"
              :style="{ backgroundColor: acc.color }"
            />

            <div class="flex-1 min-w-0">
              <div class="text-[14px] font-bold text-[#0D47A1] truncate">
                {{ acc.name }}
              </div>
              <div class="text-[12px] text-[#546E7A]">
                {{ acc.subtitle }}
              </div>
            </div>

            <div class="text-right shrink-0">
              <div class="text-[14px] font-bold text-[#0D47A1]">
                ฿{{ acc.balance.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
              </div>
              <div
                v-if="selectedAccountId === acc.id"
                class="text-[14px] font-bold text-[#0D47A1] leading-none mt-1"
              >
                ✓
              </div>
            </div>
          </button>
        </div>

        <div class="grid grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            class="h-12 rounded-[12px] border border-[#90CAF9] bg-white text-[#0D47A1] text-[14px] font-semibold cursor-pointer"
            @click="$emit('add-account')"
          >
            + เพิ่มบัญชี
          </button>
          <button
            type="button"
            class="h-12 rounded-[12px] border border-[#90CAF9] bg-white text-[#0D47A1] text-[14px] font-semibold cursor-pointer"
            @click="$emit('manage-accounts')"
          >
            จัดการบัญชี
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
