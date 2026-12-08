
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
})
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
    />
  </section>
</template>
