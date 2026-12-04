<script setup>
import { computed } from 'vue'

const props = defineProps({
  navItems: {
    type: Array,
    required: true,
  },
  activeTab: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['change-tab', 'add'])

const leftItems = computed(() => props.navItems.slice(0, 2))
const rightItems = computed(() => props.navItems.slice(2, 4))
</script>

<template>
  <nav
    aria-label="แถบนำทางด้านล่าง"
    class="fixed inset-x-0 bottom-0 z-20 border-t border-slate-100
           bg-white shadow-[0_-4px_20px_rgba(13,71,161,0.06)]"
  >
    <div
      class="mx-auto grid max-w-md grid-cols-5 items-center
             px-2 pt-2.5 pb-4 md:max-w-2xl"
    >
      <button
        v-for="item in leftItems"
        :key="item.key"
        type="button"
        @click="emit('change-tab', item.key)"
        class="py-1 text-center text-xs transition sm:text-sm"
        :class="
          activeTab === item.key
            ? 'font-bold text-primary'
            : 'font-medium text-slate-500 hover:text-primary'
        "
      >
        {{ item.label }}
      </button>

      <!-- Center Floating Action Button -->
      <div class="flex justify-center">
        <button
          type="button"
          aria-label="เพิ่มรายการใหม่"
          @click="emit('add')"
          class="-mt-8 flex h-14 w-14 items-center justify-center
                 rounded-full bg-secondary text-primary
                 shadow-lg shadow-secondary/35 transition
                 hover:brightness-105 active:scale-95"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M12 5v14" />
            <path d="M5 12h14" />
          </svg>
        </button>
      </div>

      <button
        v-for="item in rightItems"
        :key="item.key"
        type="button"
        @click="emit('change-tab', item.key)"
        class="py-1 text-center text-xs transition sm:text-sm"
        :class="
          activeTab === item.key
            ? 'font-bold text-primary'
            : 'font-medium text-slate-500 hover:text-primary'
        "
      >
        {{ item.label }}
      </button>
    </div>
  </nav>
</template>
