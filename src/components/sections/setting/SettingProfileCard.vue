
<script setup>
defineProps({
  profile: {
    type: Object,
    required: true,
  },
})

defineEmits(['edit'])
</script>

<template>
  <section
    class="flex items-center gap-4 rounded-3xl bg-white p-5 shadow-sm"
  >
    <div
      class="flex h-20 w-20 shrink-0 items-center justify-center
      overflow-hidden rounded-full bg-[#90CAF9]"
    >
      <img
        v-if="profile.avatar"
        :src="profile.avatar"
        alt="Profile"
        class="h-full w-full object-cover"
      />

      <span
        v-else
        class="text-3xl font-bold text-[#0D47A1]"
      >
        {{ profile.name?.charAt(0) || '?' }}
      </span>
    </div>

    <div class="min-w-0 flex-1">
      <h2 class="truncate text-xl font-bold text-[#0D47A1]">
        {{ profile.name }}
      </h2>

      <p class="truncate text-sm text-slate-500">
        {{ profile.email }}
      </p>
    </div>

    <button
      type="button"
      @click="$emit('edit')"
      class="shrink-0 rounded-2xl border border-[#90CAF9]
      px-5 py-3 font-semibold text-[#0D47A1]
      transition hover:bg-[#E3F2FD]"
    >
      แก้ไข
    </button>
  </section>
</template>
