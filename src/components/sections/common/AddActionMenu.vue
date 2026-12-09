
<script setup>
defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:modelValue', 'select'])

function closeMenu() {
  emit('update:modelValue', false)
}

function selectAction(action) {
  emit('select', action)
  closeMenu()
}
</script>

<template>
  <Teleport to="body">
    <Transition name="menu-fade">
      <div v-if="modelValue">
        <!-- พื้นหลังสำหรับกดปิด -->
        <button
          type="button"
          aria-label="ปิดเมนู"
          class="fixed inset-0 z-20 bg-slate-900/25 backdrop-blur-[2px]"
          @click="closeMenu"
        />

        <!-- Radial Menu -->
        <div
          class="fixed inset-x-0 bottom-[calc(85px+env(safe-area-inset-bottom))]
                 z-40 mx-auto h-[230px] max-w-xl pointer-events-none"
        >
          <!-- Scan Slip -->
          <button
            type="button"
            aria-label="สแกนสลิป"
            title="สแกนสลิป"
            class="radial-item absolute bottom-5 left-[20%]
                   flex h-[68px] w-[68px] -translate-x-1/2
                   items-center justify-center rounded-full
                   border-2 border-[#164DA3] bg-white
                   text-[#2196F3] shadow-lg pointer-events-auto"
            @click="selectAction('scan')"
          >
            <svg viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round"
              class="h-8 w-8">
              <path d="M4 5V3h4M16 3h4v4M20 16v5h-5M8 21H4v-5"/>
              <path d="M7 12h10M7 9h10M7 15h6"/>
            </svg>
          </button>

          <!-- Voice Input -->
          <button
            type="button"
            aria-label="พูดบันทึก"
            title="พูดบันทึก"
            class="radial-item absolute bottom-[130px] left-1/2
                   flex h-[68px] w-[68px] -translate-x-1/2
                   items-center justify-center rounded-full
                   border-2 border-[#164DA3] bg-white
                   text-[#2196F3] shadow-lg pointer-events-auto"
            @click="selectAction('voice')"
          >
            <svg viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round"
              class="h-8 w-8">
              <rect x="9" y="2" width="6" height="12" rx="3"/>
              <path d="M5 10a7 7 0 0 0 14 0M12 19v3M8 22h8"/>
            </svg>
          </button>

          <!-- Manual Add -->
          <button
            type="button"
            aria-label="เพิ่มรายการเอง"
            title="เพิ่มรายการเอง"
            class="radial-item absolute bottom-5 right-[20%]
                   flex h-[68px] w-[68px] translate-x-1/2
                   items-center justify-center rounded-full
                   border-2 border-[#164DA3] bg-white
                   text-[#2196F3] shadow-lg pointer-events-auto"
            @click="selectAction('manual')"
          >
            <svg viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round"
              class="h-8 w-8">
              <path d="M12 5v14M5 12h14"/>
              <circle cx="12" cy="12" r="10"/>
            </svg>
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.menu-fade-enter-active,
.menu-fade-leave-active {
  transition: opacity 0.2s ease;
}

.menu-fade-enter-from,
.menu-fade-leave-to {
  opacity: 0;
}

.radial-item {
  animation: radial-pop 0.3s ease both;
}

@keyframes radial-pop {
  from {
    opacity: 0;
    scale: 0.5;
  }
  to {
    opacity: 1;
    scale: 1;
  }
}

.radial-item:active {
  scale: 0.92;
}
</style>
