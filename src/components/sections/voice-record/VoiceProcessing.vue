
<script setup>
defineProps({
  transcript: {
    type: String,
    default: '',
  },
})

defineEmits(['cancel'])
</script>

<template>
  <div class="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-6 py-10">
    <div class="rounded-full bg-white px-5 py-2 text-sm font-bold text-[#0D47A1]">
      กำลังประมวลผล
    </div>

    <!-- Waveform -->
    <div class="my-12 flex h-24 items-center justify-center gap-2">
      <span
        v-for="(height, index) in [14, 30, 50, 75, 45, 80, 55, 72, 40, 20]"
        :key="index"
        class="w-3 animate-pulse rounded-full bg-[#90CAF9]"
        :style="{
          height: `${height}px`,
          animationDelay: `${index * 100}ms`,
        }"
      />
    </div>

    <!-- Transcript -->
    <div class="w-full rounded-3xl border border-[#DCEAF5] bg-white p-6 text-center shadow-sm">
      <p class="mb-3 text-sm text-slate-500">
        ข้อความที่ได้ยิน
      </p>

      <p class="text-xl font-bold leading-relaxed text-[#0D47A1]">
        “{{ transcript }}”
      </p>
    </div>

    <h2 class="mt-10 text-lg font-bold text-[#0D47A1]">
      กำลังแปลงเสียงเป็นรายการ...
    </h2>

    <!-- Progress -->
    <div class="mt-6 h-2.5 w-full overflow-hidden rounded-full bg-[#BBDEFB]">
      <div class="h-full w-3/4 animate-pulse rounded-full bg-[#2196F3]" />
    </div>

    <button
      type="button"
      @click="$emit('cancel')"
      class="mt-10 rounded-2xl border border-[#90CAF9] bg-white px-8 py-3 text-base font-bold text-[#0D47A1] transition hover:bg-blue-50"
    >
      ยกเลิก
    </button>
  </div>
</template>
