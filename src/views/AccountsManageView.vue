<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import AccountHeader from '../components/sections/accounts/AccountHeader.vue'

const router = useRouter()

const accounts = ref([
  {
    id: 'kbank',
    name: 'กสิกรไทย · ออมทรัพย์',
    subtitle: '••4821',
    balance: 52300,
    color: '#2196F3',
    isDefault: true,
    isHidden: false,
  },
  {
    id: 'scb',
    name: 'ไทยพาณิชย์ · ออมทรัพย์',
    subtitle: '••7730',
    balance: 21950,
    color: '#90CAF9',
    isDefault: false,
    isHidden: false,
  },
  {
    id: 'ktb',
    name: 'กรุงไทย · กระแสรายวัน',
    subtitle: '••1196',
    balance: 7500,
    color: '#7E57C2',
    isDefault: false,
    isHidden: false,
  },
  {
    id: 'cash',
    name: 'เงินสดในมือ',
    subtitle: 'ไม่ผูกธนาคาร',
    balance: 2500,
    color: '#B0BEC5',
    isDefault: false,
    isHidden: false,
  },
  {
    id: 'ttb',
    name: 'ทหารไทยธนชาต',
    subtitle: '••3302',
    balance: 0,
    color: '#B0BEC5',
    isDefault: false,
    isHidden: true,
  },
])

const activeAccounts = computed(() =>
  accounts.value.filter((a) => !a.isHidden)
)
const hiddenAccounts = computed(() =>
  accounts.value.filter((a) => a.isHidden)
)

const totalBalance = computed(() =>
  activeAccounts.value.reduce((sum, a) => sum + a.balance, 0)
)

function unhideAccount(id) {
  const target = accounts.value.find((a) => a.id === id)
  if (target) target.isHidden = false
}
</script>

<template>
  <div class="min-h-screen bg-[#E3F2FD] text-[#0D47A1] flex justify-center">
    <div class="w-full max-w-[390px] min-h-screen flex flex-col">
      <AccountHeader title="จัดการบัญชี" @back="router.back()" />

      <main class="flex-1 flex flex-col gap-3.5 px-4 py-2 overflow-y-auto">
        <!-- Total Balance Card -->
        <section
          class="bg-white border border-[#D3E6F8] rounded-[16px] px-4 py-3.5 flex items-center justify-between shadow-[0_1px_3px_0_rgba(13,71,161,0.08)]"
        >
          <span class="text-[13px] text-[#4A6580]">
            ยอดรวม {{ activeAccounts.length }} บัญชีที่ใช้งาน
          </span>
          <span class="text-[16px] font-bold text-[#0D47A1]">
            ฿{{ totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
          </span>
        </section>

        <!-- Active Accounts Card -->
        <section
          class="bg-white border border-[#D3E6F8] rounded-[16px] px-4 py-1 shadow-[0_1px_3px_0_rgba(13,71,161,0.08)]"
        >
          <div
            v-for="(acc, idx) in activeAccounts"
            :key="acc.id"
            class="flex items-center gap-3 py-3"
            :class="{
              'border-b border-[#E3F2FD]': idx < activeAccounts.length - 1,
            }"
          >
            <div
              class="w-10 h-10 rounded-[12px] shrink-0"
              :style="{ backgroundColor: acc.color }"
            />
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-1.5">
                <span class="text-[14px] font-bold text-[#0D47A1] truncate">
                  {{ acc.name }}
                </span>
                <span
                  v-if="acc.isDefault"
                  class="px-2 py-0.5 rounded-full bg-[#E8F5E9] text-[#2E7D32] text-[11px] font-semibold shrink-0"
                >
                  ค่าเริ่มต้น
                </span>
              </div>
              <div class="text-[12px] text-[#4A6580]">
                {{ acc.subtitle }} · ฿{{ acc.balance.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
              </div>
            </div>
            <button
              type="button"
              class="h-10 px-3.5 rounded-[12px] border border-[#90CAF9] bg-white text-[13px] font-semibold text-[#0D47A1] shrink-0 cursor-pointer"
              @click="router.push(`/accounts/${acc.id}/edit`)"
            >
              แก้ไข
            </button>
          </div>
        </section>

        <!-- Hidden Accounts (Soft Deleted) -->
        <div v-if="hiddenAccounts.length > 0" class="flex flex-col gap-2 pt-1">
          <div class="text-[13px] font-semibold text-[#4A6580] px-1">
            ซ่อนอยู่ · {{ hiddenAccounts.length }}
          </div>
          <section
            class="bg-white border border-[#D3E6F8] rounded-[16px] px-4 py-1 shadow-[0_1px_3px_0_rgba(13,71,161,0.08)]"
          >
            <div
              v-for="acc in hiddenAccounts"
              :key="acc.id"
              class="flex items-center gap-3 py-3"
            >
              <div
                class="w-10 h-10 rounded-[12px] shrink-0"
                :style="{ backgroundColor: acc.color }"
              />
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-1.5">
                  <span class="text-[14px] font-bold text-[#0D47A1] truncate">
                    {{ acc.name }}
                  </span>
                  <span
                    class="px-2 py-0.5 rounded-full bg-[#E3F2FD] text-[#0D47A1] text-[11px] font-semibold shrink-0"
                  >
                    ซ่อนอยู่
                  </span>
                </div>
                <div class="text-[12px] text-[#4A6580]">
                  {{ acc.subtitle }} · ฿{{ acc.balance.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
                </div>
              </div>
              <button
                type="button"
                class="h-10 px-3.5 rounded-[12px] border border-[#90CAF9] bg-white text-[13px] font-semibold text-[#0D47A1] shrink-0 cursor-pointer"
                @click="unhideAccount(acc.id)"
              >
                แสดง
              </button>
            </div>
          </section>
        </div>
      </main>

      <footer class="px-4 pt-3 pb-8">
        <button
          type="button"
          class="w-full h-[52px] bg-[#0D47A1] text-white rounded-[12px] text-[14px] font-semibold cursor-pointer"
          @click="router.push('/accounts/add')"
        >
          + เพิ่มบัญชี
        </button>
      </footer>
    </div>
  </div>
</template>
