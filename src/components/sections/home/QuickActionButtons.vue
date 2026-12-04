<script setup>
defineProps({
  actions: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['select'])
</script>

<template>
  <section aria-label="เมนูลัดบันทึกรายการ" class="grid grid-cols-3 gap-3">
    <button
      v-for="action in actions"
      :key="action.key"
      type="button"
      @click="emit('select', action)"
      class="rounded-2xl border border-border/60 bg-white
             px-2 py-4 text-center text-sm font-bold text-primary
             shadow-xs transition hover:border-secondary
             hover:bg-white/90 active:scale-[0.98]"
    >
      {{ action.label }}
    </button>
  </section>
</template>
