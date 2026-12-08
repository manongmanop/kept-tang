<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

import BudgetHeader from '../components/sections/budget/BudgetHeader.vue'
import BudgetTotalInputCard from '../components/sections/budget/BudgetTotalInputCard.vue'
import BudgetAllocationCard from '../components/sections/budget/BudgetAllocationCard.vue'
import BudgetAlertBanner from '../components/sections/budget/BudgetAlertBanner.vue'

const router = useRouter()

const totalBudget = ref(40000)

const categories = ref([
  { id: 1, name: 'อาหารและเครื่องดื่ม', color: '#0D47A1', limit: 12000 },
  { id: 2, name: 'การเดินทาง', color: '#2196F3', limit: 6000 },
  { id: 3, name: 'ช้อปปิ้ง', color: '#F28C28', limit: 4000 },
  { id: 4, name: 'ค่าใช้จ่ายและบิล', color: '#90CAF9', limit: 6000 },
  { id: 5, name: 'อื่น ๆ', color: '#B0BEC5', limit: 3000 },
])

const allocatedTotal = computed(() =>
  categories.value.reduce((sum, cat) => sum + (Number(cat.limit) || 0), 0)
)

const isOverBudget = computed(() => allocatedTotal.value > totalBudget.value)

function handleUpdateLimit({ id, limit }) {
  const target = categories.value.find((c) => c.id === id)
  if (target) {
    target.limit = limit
  }
}

function goBack() {
  router.back()
}

function handleSave() {
  if (isOverBudget.value) return
  router.push({ name: 'budget' })
}
</script>

<template>
  <div class="min-h-screen bg-[#E3F2FD] text-[#0D47A1] flex justify-center">
    <div class="w-full max-w-[390px] min-h-screen flex flex-col">
      <BudgetHeader title="ตั้งงบประมาณ" @back="goBack" />

      <main class="flex-1 flex flex-col gap-3.5 px-4 py-2 overflow-y-auto">
        <BudgetTotalInputCard v-model="totalBudget" />

        <BudgetAllocationCard
          :categories="categories"
          :total-budget="totalBudget"
          @update-limit="handleUpdateLimit"
        />

        <BudgetAlertBanner
          prefix="ตัวอย่างเตือน:"
          message="ถ้าแบ่งเกินงบรวม จะแสดงยอดที่เกินและปิดปุ่มบันทึกจนกว่าจะแก้"
        />
      </main>

      <footer class="px-4 pt-3 pb-8 grid grid-cols-2 gap-3">
        <button
          type="button"
          class="h-12 rounded-[12px] border border-[#90CAF9] bg-white text-[#0D47A1] text-[14px] font-semibold cursor-pointer"
          @click="goBack"
        >
          ยกเลิก
        </button>
        <button
          type="button"
          class="h-12 rounded-[12px] text-white text-[14px] font-semibold transition-colors cursor-pointer"
          :class="
            isOverBudget
              ? 'bg-[#8FAAD6] cursor-not-allowed'
              : 'bg-[#0D47A1]'
          "
          :disabled="isOverBudget"
          @click="handleSave"
        >
          บันทึกงบ
        </button>
      </footer>
    </div>
  </div>
</template>
