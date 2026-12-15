
<script setup>
defineProps({
  items: {
    type: Array,
    default: () => [],
  },
})

defineEmits(['select'])
</script>

<template>
  <section class="rounded-3xl bg-white p-5 shadow-sm">
    <h2 class="mb-4 text-xl font-bold text-[#0D47A1]">
      ทั่วไป
    </h2>

    <div>
      <button
        v-for="item in items"
        :key="item.key"
        type="button"
        @click="$emit('select', item)"
        class="flex w-full items-center justify-between gap-3
        border-b border-[#E3F2FD] py-4 text-left
        last:border-b-0 hover:bg-[#F5FAFF]"
      >
        <span class="text-base text-[#0D47A1]">
          {{ item.label }}
        </span>

        <span class="shrink-0 text-sm text-slate-500">
          {{ item.value }}
          <span class="ml-1">›</span>
        </span>
      </button>
    </div>
  </section>
</template>
