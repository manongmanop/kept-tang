<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

import CategoryHeader from '../components/sections/categories/CategoryHeader.vue'
import CategoryTypeTabs from '../components/sections/categories/CategoryTypeTabs.vue'
import CategoryList from '../components/sections/categories/CategoryList.vue'
import CategoryCreateSheet from '../components/sections/categories/CategoryCreateSheet.vue'
import CategoryEditSheet from '../components/sections/categories/CategoryEditSheet.vue'
import CategoryDeleteModal from '../components/sections/categories/CategoryDeleteModal.vue'

const router = useRouter()

const activeType = ref('expense')

const categories = ref([
  // Expense categories
  {
    id: 1,
    name: 'อาหารและเครื่องดื่ม',
    type: 'expense',
    icon: 'utensils',
    color: '#0D47A1',
    isDefault: true,
    itemCount: 18,
  },
  {
    id: 2,
    name: 'การเดินทาง',
    type: 'expense',
    icon: 'car',
    color: '#2196F3',
    isDefault: true,
    itemCount: 9,
  },
  {
    id: 3,
    name: 'ช้อปปิ้ง',
    type: 'expense',
    icon: 'shopping',
    color: '#F28C28',
    isDefault: true,
    itemCount: 5,
  },
  {
    id: 4,
    name: 'ค่าใช้จ่ายและบิล',
    type: 'expense',
    icon: 'receipt',
    color: '#90CAF9',
    isDefault: true,
    itemCount: 4,
  },
  {
    id: 5,
    name: 'กาแฟ',
    type: 'expense',
    icon: 'coffee',
    color: '#7E57C2',
    isDefault: false,
    itemCount: 7,
  },
  // Income categories
  {
    id: 6,
    name: 'เงินเดือน',
    type: 'income',
    icon: 'receipt',
    color: '#0D47A1',
    isDefault: true,
    itemCount: 3,
  },
  {
    id: 7,
    name: 'รายได้เสริม',
    type: 'income',
    icon: 'shopping',
    color: '#2196F3',
    isDefault: true,
    itemCount: 2,
  },
  {
    id: 8,
    name: 'โบนัส',
    type: 'income',
    icon: 'coffee',
    color: '#F28C28',
    isDefault: false,
    itemCount: 1,
  },
])

const filteredCategories = computed(() =>
  categories.value.filter((cat) => cat.type === activeType.value)
)

const showCreateSheet = ref(false)
const showEditSheet = ref(false)
const showDeleteModal = ref(false)
const selectedCategory = ref(null)

function goBack() {
  router.back()
}

function openCreateSheet() {
  showCreateSheet.value = true
}

function openEditSheet(category) {
  selectedCategory.value = category
  showEditSheet.value = true
}

function handleCreateCategory(payload) {
  categories.value.push({
    id: Date.now(),
    name: payload.name,
    type: payload.type,
    icon: payload.icon,
    color: payload.color,
    isDefault: false,
    itemCount: 0,
  })
  activeType.value = payload.type
  showCreateSheet.value = false
}

function handleSaveCategory(payload) {
  const target = categories.value.find((c) => c.id === payload.id)
  if (target) {
    target.name = payload.name
    target.icon = payload.icon
    target.color = payload.color
  }
  showEditSheet.value = false
}

function handleRequestDelete(category) {
  selectedCategory.value = category
  showEditSheet.value = false
  showDeleteModal.value = true
}

function handleConfirmDelete({ id }) {
  categories.value = categories.value.filter((c) => c.id !== id)
  showDeleteModal.value = false
  selectedCategory.value = null
}
</script>

<template>
  <div class="min-h-screen bg-[#E3F2FD] text-[#0D47A1] flex justify-center">
    <div class="w-full max-w-[390px] min-h-screen flex flex-col">
      <CategoryHeader @back="goBack" />

      <main class="flex-1 flex flex-col gap-3 px-4 py-2 overflow-y-auto">
        <CategoryTypeTabs v-model="activeType" />
        <CategoryList :categories="filteredCategories" @edit="openEditSheet" />
      </main>

      <footer class="px-4 pt-3 pb-8">
        <button
          type="button"
          class="w-full h-[52px] bg-[#0D47A1] text-white rounded-[12px] text-[14px] font-semibold flex items-center justify-center cursor-pointer active:scale-[0.99] transition-transform"
          @click="openCreateSheet"
        >
          + สร้างหมวดหมู่
        </button>
      </footer>
    </div>

    <CategoryCreateSheet
      :show="showCreateSheet"
      :default-type="activeType"
      @close="showCreateSheet = false"
      @create="handleCreateCategory"
    />

    <CategoryEditSheet
      :show="showEditSheet"
      :category="selectedCategory"
      @close="showEditSheet = false"
      @save="handleSaveCategory"
      @request-delete="handleRequestDelete"
    />

    <CategoryDeleteModal
      :show="showDeleteModal"
      :category="selectedCategory"
      @close="showDeleteModal = false"
      @confirm="handleConfirmDelete"
    />
  </div>
</template>
