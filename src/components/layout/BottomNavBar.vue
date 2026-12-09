<script setup>
defineProps({
  active: {
    type: String,
    default: 'home'
  },
  addMenuOpen: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['navigate', 'add'])

const menus = [
  { label: 'หน้าหลัก', value: 'home', icon: '⌂' },
  { label: 'รายการ', value: 'transactions', icon: '▤' },
  { label: 'งบ', value: 'budget', icon: '◷' },
  { label: 'รายงาน', value: 'reports', icon: '▥' }
]
</script>

<template>
  <nav class="fixed inset-x-0 bottom-0 z-30 border-t border-[#DCEAF5] bg-white/95 px-3 pb-[max(12px,env(safe-area-inset-bottom))] pt-2 backdrop-blur">
    <div class="mx-auto flex max-w-xl items-center justify-between">
      <template v-for="menu in menus.slice(0, 2)" :key="menu.value">
        <button
          @click="emit('navigate', menu.value)"
          class="flex min-w-14 flex-col items-center gap-1 text-xs"
          :class="active === menu.value ? 'font-bold text-[#164DA3]' : 'text-slate-500'"
        >
          <span class="text-2xl">{{ menu.icon }}</span>
          {{ menu.label }}
        </button>
      </template>

      <button
        type="button"
        @click="emit('add')"
        aria-label="เพิ่มรายการ"
        class="-mt-8 flex h-18 w-18 items-center justify-center
              rounded-full bg-[#2196F3] text-4xl text-white shadow-lg"
            >
         {{ addMenuOpen ? '×' :       '+' }}
        </button>

      <template v-for="menu in menus.slice(2)" :key="menu.value">
        <button
          @click="emit('navigate', menu.value)"
          class="flex min-w-14 flex-col items-center gap-1 text-xs"
          :class="active === menu.value ? 'font-bold text-[#164DA3]' : 'text-slate-500'"
        >
          <span class="text-2xl">{{ menu.icon }}</span>
          {{ menu.label }}
        </button>
      </template>
    </div>
  </nav>
</template>