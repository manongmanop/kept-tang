
<script setup>
import { computed } from 'vue'

const props = defineProps({
  dateLabel: {
    type: String,
    default: ''
  },
  userName: {
    type: String,
    default: 'ผู้ใช้งาน'
  },
  avatarInitial: {
    type: String,
    default: ''
  }
})

defineEmits(['open-settings'])

const displayInitial = computed(() => {
  if (props.avatarInitial?.trim()) {
    return props.avatarInitial.trim().charAt(0)
  }

  return props.userName?.trim().charAt(0) || 'K'
})
</script>

<template>
  <header class="flex items-center justify-between gap-4">
    <div>
      <p class="text-xs font-medium text-slate-500 sm:text-sm">
        {{ dateLabel }}
      </p>

      <h1 class="mt-0.5 text-xl font-bold text-primary sm:text-2xl">
        สวัสดี คุณ{{ userName }}
      </h1>
    </div>

    <button
      type="button"
      class="flex h-11 w-11 shrink-0 items-center justify-center
             rounded-full bg-border/80 text-base font-bold
             text-primary shadow-xs cursor-pointer hover:bg-border transition-colors"
      :aria-label="`โปรไฟล์ คุณ${userName}`"
      @click="$emit('open-settings')"
    >
      {{ displayInitial }}
    </button>
  </header>
</template>
