<script setup>
const bars = [
  { label: '27', height: 60, active: false },
  { label: '28', height: 95, active: false },
  { label: '29', height: 35, active: false },
  { label: '30', height: 75, active: false },
  { label: '1', height: 95, active: false },
  { label: '2', height: 45, active: false },
  { label: 'วันนี้', height: 14, active: true },
]

const todayTransactions = [
  {
    id: 1,
    title: 'ข้าวมันไก่ ร้านป้าแดง',
    meta: '12:14 · เงินสด',
    amount: '-฿65',
  },
  {
    id: 2,
    title: 'กาแฟ Amazon',
    meta: '08:40 · E-Wallet',
    amount: '-฿85',
  },
]
</script>

<template>
  <div class="flex flex-col gap-3.5">
    <!-- KPI Row -->
    <div class="grid grid-cols-2 gap-3">
      <div
        class="bg-white border border-[#D3E6F8] rounded-[16px] p-3.5 shadow-[0_1px_3px_0_rgba(13,71,161,0.08)]"
      >
        <div class="text-[12px] text-[#546E7A]">รายจ่ายวันนี้</div>
        <div class="text-[22px] font-bold text-[#C62828] mt-1">-฿150</div>
      </div>

      <div
        class="bg-white border border-[#D3E6F8] rounded-[16px] p-3.5 shadow-[0_1px_3px_0_rgba(13,71,161,0.08)]"
      >
        <div class="text-[12px] text-[#546E7A]">เฉลี่ยรายวันเดือนนี้</div>
        <div class="text-[22px] font-bold text-[#0D47A1] mt-1">฿955</div>
      </div>
    </div>

    <!-- 7-Day Bar Chart -->
    <section
      class="bg-white border border-[#D3E6F8] rounded-[16px] p-4 shadow-[0_1px_3px_0_rgba(13,71,161,0.08)] flex flex-col gap-4"
    >
      <h2 class="text-[15px] font-bold text-[#0D47A1]">รายจ่าย 7 วันล่าสุด</h2>

      <div class="h-32 flex items-end justify-between gap-2 pt-2 border-b border-[#E3F2FD] pb-2">
        <div
          v-for="bar in bars"
          :key="bar.label"
          class="flex-1 flex flex-col items-center justify-end h-full gap-1.5"
        >
          <div
            class="w-full max-w-[26px] rounded-t-[6px] transition-all"
            :class="bar.active ? 'bg-[#0D47A1]' : 'bg-[#2196F3]'"
            :style="{ height: `${bar.height}%` }"
          />
        </div>
      </div>
      <div class="flex justify-between text-[11px] text-[#546E7A] -mt-2 px-1">
        <span
          v-for="bar in bars"
          :key="bar.label"
          class="flex-1 text-center"
          :class="bar.active ? 'font-bold text-[#0D47A1]' : ''"
        >
          {{ bar.label }}
        </span>
      </div>
    </section>

    <!-- Today Transactions -->
    <section
      class="bg-white border border-[#D3E6F8] rounded-[16px] p-4 shadow-[0_1px_3px_0_rgba(13,71,161,0.08)] flex flex-col gap-1"
    >
      <h2 class="text-[15px] font-bold text-[#0D47A1] mb-1">รายการวันนี้</h2>

      <div
        v-for="(item, idx) in todayTransactions"
        :key="item.id"
        class="flex items-center gap-3 py-2.5"
        :class="{
          'border-b border-[#E3F2FD]': idx < todayTransactions.length - 1,
        }"
      >
        <div class="w-10 h-10 rounded-[12px] bg-[#E3F2FD] shrink-0" />
        <div class="flex-1 min-w-0">
          <div class="text-[14px] font-bold text-[#0D47A1] truncate">
            {{ item.title }}
          </div>
          <div class="text-[12px] text-[#546E7A]">{{ item.meta }}</div>
        </div>
        <div class="text-[14px] font-bold text-[#C62828] shrink-0">
          {{ item.amount }}
        </div>
      </div>
    </section>
  </div>
</template>
