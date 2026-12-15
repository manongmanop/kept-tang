
<script setup>
defineProps({
  budgetAlert: {
    type: Boolean,
    default: true,
  },
  weeklySummary: {
    type: Boolean,
    default: true,
  },
})

defineEmits([
  'update:budgetAlert',
  'update:weeklySummary',
  'open-settings',
])
</script>

<template>
  <section class="rounded-3xl bg-white p-5 shadow-sm">
    <div class="mb-5 flex items-center justify-between">
      <h2 class="text-xl font-bold text-[#0D47A1]">
        การแจ้งเตือน
      </h2>

      <button
        type="button"
        @click="$emit('open-settings')"
        class="font-semibold text-[#0D47A1] underline"
      >
        ตั้งค่าทั้งหมด ›
      </button>
    </div>

    <div class="space-y-5">
      <label class="flex cursor-pointer items-center justify-between gap-4">
        <span class="text-base text-[#0D47A1]">
          เตือนเมื่อใช้งบเกิน 80%
        </span>

        <input
          type="checkbox"
          :checked="budgetAlert"
          @change="$emit('update:budgetAlert', $event.target.checked)"
          class="h-6 w-6 accent-[#2196F3]"
        />
      </label>

      <label class="flex cursor-pointer items-center justify-between gap-4">
        <span class="text-base text-[#0D47A1]">
          สรุปรายสัปดาห์ทางอีเมล
        </span>

        <input
          type="checkbox"
          :checked="weeklySummary"
          @change="$emit('update:weeklySummary', $event.target.checked)"
          class="h-6 w-6 accent-[#2196F3]"
        />
      </label>
    </div>
  </section>
</template>
