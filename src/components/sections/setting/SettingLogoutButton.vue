
<script setup>
defineEmits(['logout'])
</script>

<template>
  <button
    type="button"
    @click="$emit('logout')"
    class="w-full rounded-2xl border border-red-400
    bg-white py-4 font-bold text-red-600
    transition hover:bg-red-50"
  >
    ออกจากระบบ
  </button>
</template>
