<script setup>
import { computed } from 'vue'

const props = defineProps({
  dateLabel: {
    type: String,
    required: true,
  },
  userName: {
    type: String,
    required: true,
  },
  avatarInitial: {
    type: String,
    default: '',
  },
})

const displayInitial = computed(() => {
  if (props.avatarInitial) return props.avatarInitial
  return props.userName.trim().charAt(0) || 'K'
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

    <div
      class="flex h-11 w-11 shrink-0 items-center justify-center
             rounded-full bg-border/80 text-base font-bold
             text-primary shadow-xs"
      :aria-label="`โปรไฟล์ คุณ${userName}`"
    >
      {{ displayInitial }}
    </div>
  </header>
</template>
