
<script setup>
import TransactionItem from './TransactionItem.vue'

defineProps({
  title: {
    type: String,
    required: true,
  },
  transactions: {
    type: Array,
    default: () => [],
  },
  selectionMode: {
    type: Boolean,
    default: false,
  },
  selectedIds: {
    type: Array,
    default: () => [],
  },
})

defineEmits(['item-click', 'item-long-press'])
</script>

<template>
  <section>
    <h2 class="mb-2 text-base font-bold text-slate-600">
      {{ title }}
    </h2>

    <TransactionItem
      v-for="transaction in transactions"
      :key="transaction.id"
      :transaction="transaction"
      :selection-mode="selectionMode"
      :selected="selectedIds.includes(transaction.id)"
      @click="$emit('item-click', $event)"
      @long-press="$emit('item-long-press', $event)"
    />
  </section>
</template>
