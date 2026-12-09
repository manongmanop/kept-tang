<script setup>
const weekBars = [
  { label: 'ส.1', current: 82, prev: 72 },
  { label: 'ส.2', current: 92, prev: 86 },
  { label: 'ส.3', current: 84, prev: 76 },
  { label: 'ส.4', current: 72, prev: 68 },
]

const topCategories = [
  { name: 'อาหาร', amount: '฿2,450 · 38%', percent: 38, color: '#0D47A1' },
  { name: 'บิล', amount: '฿1,290 · 20%', percent: 20, color: '#2196F3' },
  { name: 'เดินทาง', amount: '฿1,160 · 18%', percent: 18, color: '#2196F3' },
]
</script>

<template>
  <div class="flex flex-col gap-3.5">
    <!-- KPI Row -->
    <div class="grid grid-cols-2 gap-3">
      <div
        class="bg-white border border-[#D3E6F8] rounded-[16px] p-3.5 shadow-[0_1px_3px_0_rgba(13,71,161,0.08)]"
      >
        <div class="text-[12px] text-[#546E7A]">รายจ่ายสัปดาห์นี้</div>
        <div class="text-[22px] font-bold text-[#C62828] mt-1">-฿6,440</div>
      </div>

      <div
        class="bg-white border border-[#D3E6F8] rounded-[16px] p-3.5 shadow-[0_1px_3px_0_rgba(13,71,161,0.08)]"
      >
        <div class="text-[12px] text-[#546E7A]">เทียบสัปดาห์ก่อน</div>
        <div class="text-[22px] font-bold text-[#0D47A1] mt-1">▼ ฿660</div>
      </div>
    </div>

    <!-- 4-Week Comparison -->
    <section
      class="bg-white border border-[#D3E6F8] rounded-[16px] p-4 shadow-[0_1px_3px_0_rgba(13,71,161,0.08)] flex flex-col gap-3"
    >
      <h2 class="text-[15px] font-bold text-[#0D47A1]">เปรียบเทียบ 4 สัปดาห์</h2>

      <div class="h-32 flex items-end justify-around gap-3 pt-2 border-b border-[#E3F2FD] pb-2">
        <div
          v-for="w in weekBars"
          :key="w.label"
          class="flex items-end gap-1 h-full"
        >
          <div
            class="w-5 rounded-t-[6px] bg-[#90CAF9]"
            :style="{ height: `${w.current}%` }"
          />
          <div
            class="w-5 rounded-t-[6px] bg-[#2196F3]"
            :style="{ height: `${w.prev}%` }"
          />
        </div>
      </div>

      <div class="flex justify-around text-[12px] text-[#546E7A] -mt-1">
        <span v-for="w in weekBars" :key="w.label">{{ w.label }}</span>
      </div>

      <div class="flex items-center gap-4 text-[12px] text-[#546E7A] pt-1">
        <span class="flex items-center gap-1.5">
          <span class="w-2.5 h-2.5 rounded-sm bg-[#90CAF9]" /> เดือนนี้
        </span>
        <span class="flex items-center gap-1.5">
          <span class="w-2.5 h-2.5 rounded-sm bg-[#2196F3]" /> เดือนก่อน
        </span>
      </div>
    </section>

    <!-- Top Categories -->
    <section
      class="bg-white border border-[#D3E6F8] rounded-[16px] p-4 shadow-[0_1px_3px_0_rgba(13,71,161,0.08)] flex flex-col gap-3.5"
    >
      <h2 class="text-[15px] font-bold text-[#0D47A1]">หมวดสูงสุดของสัปดาห์</h2>

      <div v-for="cat in topCategories" :key="cat.name" class="flex flex-col gap-1.5">
        <div class="flex items-center justify-between text-[13px]">
          <span class="text-[#0D47A1]">{{ cat.name }}</span>
          <span class="font-bold text-[#0D47A1]">{{ cat.amount }}</span>
        </div>
        <div class="w-full h-2 bg-[#E3F2FD] rounded-full overflow-hidden">
          <div
            class="h-full rounded-full"
            :style="{ width: `${cat.percent}%`, backgroundColor: cat.color }"
          />
        </div>
      </div>
    </section>
  </div>
</template>
