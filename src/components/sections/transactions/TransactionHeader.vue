
<script setup>
defineEmits(['back', 'add'])
</script>

<template>
  <header class="flex items-center justify-between gap-3">
    <div class="flex items-center gap-3">
      <button
        type="button"
        aria-label="ย้อนกลับ"
        @click="$emit('back')"
        class="flex h-12 w-12 items-center justify-center
               rounded-2xl border border-border bg-white
               text-2xl font-bold text-primary shadow-xs
               transition hover:bg-surface"
      >
        ‹
      </button>

      <h1 class="text-2xl font-bold text-primary sm:text-3xl">
        รายการ
      </h1>
    </div>

    <button
      type="button"
      @click="$emit('add')"
      class="rounded-2xl bg-primary px-5 py-3
             text-sm font-bold text-white shadow-sm
             transition hover:bg-blue-800"
    >
      + เพิ่ม
    </button>
  </header>
</template>
