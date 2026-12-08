<script setup>
defineProps({
  navItems: {
    type: Array,
    default: () => [],
  },
  activeTab: {
    type: String,
    default: 'home',
  },
})

const emit = defineEmits(['change-tab', 'add'])
</script>

<template>
  <div class="min-h-screen bg-surface lg:flex">

    <!-- Desktop Sidebar -->
    <aside
      class="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col
             lg:justify-between lg:border-r lg:border-border/50
             lg:bg-white lg:px-5 lg:py-8"
    >
      <div>
        <!-- Brand -->
        <div class="mb-8 flex items-center gap-3 px-2">
          <div
            class="flex h-10 w-10 items-center justify-center
                   rounded-xl bg-primary text-lg font-black text-white"
          >
            K
          </div>
          <span class="text-lg font-bold text-primary">
            Kept · เก็บ
          </span>
        </div>

        <!-- Primary Add Action -->
        <button
          type="button"
          @click="emit('add')"
          class="mb-6 flex w-full items-center justify-center gap-2
                 rounded-xl bg-secondary px-4 py-3 text-sm font-bold
                 text-white shadow-sm transition hover:bg-blue-600"
        >
          <span class="text-lg leading-none text-primary">+</span>
          บันทึกรายการ
        </button>

        <!-- Sidebar Navigation -->
        <nav aria-label="เมนูหลัก" class="space-y-1.5">
          <button
            v-for="item in navItems"
            :key="item.key"
            type="button"
            @click="emit('change-tab', item.key)"
            class="flex w-full items-center rounded-xl px-4 py-3
                   text-left text-sm transition"
            :class="
              activeTab === item.key
                ? 'bg-surface font-bold text-primary'
                : 'font-medium text-slate-600 hover:bg-surface/60 hover:text-primary'
            "
          >
            {{ item.label }}
          </button>
        </nav>
      </div>

      <p class="px-2 text-xs text-slate-400">
        Kept · เก็บ Personal Finance
      </p>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 pb-28 lg:pb-10">
      <div
        class="mx-auto w-full max-w-md px-4 pt-5
               md:max-w-2xl md:px-6
               lg:max-w-5xl lg:px-8 lg:py-8"
      >
        <slot />
      </div>
    </main>

    <!-- Mobile / Tablet Bottom Navigation -->
    <div class="lg:hidden">
      <slot name="bottom-nav" />
    </div>

  </div>
</template>
