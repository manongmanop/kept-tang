<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'

import AccountHeader from '../components/sections/accounts/AccountHeader.vue'
import AccountFormCard from '../components/sections/accounts/AccountFormCard.vue'
import AccountDeleteModal from '../components/sections/accounts/AccountDeleteModal.vue'
import AccountPermanentDeleteModal from '../components/sections/accounts/AccountPermanentDeleteModal.vue'

const router = useRouter()
const route = useRoute()

const bank = ref('ธนาคารไทยพาณิชย์')
const name = ref('บัญชีเก็บเงิน')
const last4 = ref('7730')
const balance = ref('21,950.00')
const color = ref('#90CAF9')
const includeInTotal = ref(true)
const isDefault = ref(false)

const showDeleteModal = ref(false)
const showPermanentModal = ref(false)

const currentAccount = ref({
  id: route.params.id || 'scb',
  name: name.value,
  bankLabel: 'ไทยพาณิชย์',
  last4: last4.value,
  balance: 21950,
  itemCount: 14,
})

function handleDeleteContinue(mode) {
  showDeleteModal.value = false
  if (mode === 'permanent') {
    currentAccount.value.name = name.value
    showPermanentModal.value = true
  } else {
    router.push('/accounts')
  }
}

function handlePermanentDelete() {
  showPermanentModal.value = false
  router.push('/accounts')
}
</script>

<template>
  <div class="min-h-screen bg-[#E3F2FD] text-[#0D47A1] flex justify-center">
    <div class="w-full max-w-[390px] min-h-screen flex flex-col">
      <AccountHeader title="แก้ไขบัญชี" @back="router.back()" />

      <main class="flex-1 flex flex-col gap-3.5 px-4 py-2 overflow-y-auto">
        <AccountFormCard
          :is-edit="true"
          v-model:bank="bank"
          v-model:name="name"
          v-model:last4="last4"
          v-model:balance="balance"
          v-model:color="color"
        />

        <!-- Settings Card -->
        <section
          class="bg-white border border-[#D3E6F8] rounded-[20px] px-4 py-1 shadow-[0_1px_3px_0_rgba(13,71,161,0.08)]"
        >
          <label
            class="flex items-center justify-between py-3.5 border-b border-[#E3F2FD] cursor-pointer"
          >
            <div>
              <div class="text-[14px] font-bold text-[#0D47A1]">
                รวมในยอดทั้งหมด
              </div>
              <div class="text-[12px] text-[#546E7A]">
                ปิดเพื่อซ่อนบัญชีจากหน้าหลัก
              </div>
            </div>
            <input
              v-model="includeInTotal"
              type="checkbox"
              class="w-6 h-6 accent-[#2196F3] rounded cursor-pointer"
            />
          </label>

          <label class="flex items-center justify-between py-3.5 cursor-pointer">
            <div>
              <div class="text-[14px] font-bold text-[#0D47A1]">
                ตั้งเป็นบัญชีเริ่มต้น
              </div>
              <div class="text-[12px] text-[#546E7A]">
                ใช้เป็นค่าตั้งต้นในหน้าเพิ่มรายการ
              </div>
            </div>
            <input
              v-model="isDefault"
              type="checkbox"
              class="w-6 h-6 accent-[#2196F3] rounded cursor-pointer"
            />
          </label>
        </section>

        <!-- Delete Account Button -->
        <button
          type="button"
          class="w-full h-12 rounded-[14px] border border-[#EF9A9A] bg-white text-[#C62828] text-[14px] font-semibold cursor-pointer"
          @click="showDeleteModal = true"
        >
          ลบบัญชีนี้
        </button>
      </main>

      <footer class="px-4 pt-3 pb-8 grid grid-cols-2 gap-3">
        <button
          type="button"
          class="h-12 rounded-[12px] border border-[#90CAF9] bg-white text-[#0D47A1] text-[14px] font-semibold cursor-pointer"
          @click="router.back()"
        >
          ยกเลิก
        </button>
        <button
          type="button"
          class="h-12 rounded-[12px] bg-[#0D47A1] text-white text-[14px] font-semibold cursor-pointer"
          @click="router.push('/accounts')"
        >
          บันทึกการแก้ไข
        </button>
      </footer>
    </div>

    <AccountDeleteModal
      :show="showDeleteModal"
      :account="currentAccount"
      @close="showDeleteModal = false"
      @continue="handleDeleteContinue"
    />

    <AccountPermanentDeleteModal
      :show="showPermanentModal"
      :account="currentAccount"
      @back="
        showPermanentModal = false;
        showDeleteModal = true;
      "
      @confirm="handlePermanentDelete"
    />
  </div>
</template>
