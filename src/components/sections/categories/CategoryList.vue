<script setup>
defineProps({
  categories: {
    type: Array,
    required: true,
  },
})

defineEmits(['edit'])
</script>

<template>
  <section
    class="bg-white border border-[#D3E6F8] rounded-[16px] px-4 py-1 shadow-[0_1px_3px_0_rgba(13,71,161,0.08)]"
  >
    <div
      v-for="(category, index) in categories"
      :key="category.id"
      class="flex items-center gap-3 py-3"
      :class="{
        'border-b border-[#E3F2FD]': index < categories.length - 1,
      }"
    >
      <!-- Color Badge -->
      <div
        class="w-10 h-10 rounded-[12px] shrink-0"
        :style="{ backgroundColor: category.color }"
      />

      <!-- Category Info -->
      <div class="flex-1 min-w-0">
        <div class="text-[14px] font-bold text-[#0D47A1] truncate">
          {{ category.name }}
        </div>
        <div class="text-[13px] text-[#4A6580]">
          {{ category.isDefault ? 'ค่าเริ่มต้น' : 'กำหนดเอง' }} ·
          {{ category.itemCount }} รายการ
        </div>
      </div>

      <!-- Edit Button -->
      <button
        type="button"
        class="h-11 px-3 bg-white border border-[#90CAF9] rounded-[12px] text-[14px] font-semibold text-[#0D47A1] shrink-0 cursor-pointer active:scale-95 transition-transform"
        @click="$emit('edit', category)"
      >
        แก้ไข
      </button>
    </div>

    <div
      v-if="categories.length === 0"
      class="py-8 text-center text-[14px] text-[#4A6580]"
    >
      ยังไม่มีหมวดหมู่ในประเภทนี้
    </div>
  </section>
</template>
