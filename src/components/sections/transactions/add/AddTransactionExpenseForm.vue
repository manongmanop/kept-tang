<script setup>
defineProps({
  mode: {
    type: String,
    required: true,
  },
  amount: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  method: {
    type: String,
    required: true,
  },
  account: {
    type: String,
    required: true,
  },
  dateLabel: {
    type: String,
    required: true,
  },
  timeLabel: {
    type: String,
    required: true,
  },
  note: {
    type: String,
    default: '',
  },
  attachment: {
    type: String,
    default: 'receipt_bigc.jpg',
  },
})

const emit = defineEmits([
  'update:amount',
  'update:title',
  'update:category',
  'update:method',
  'update:account',
  'update:note',
  'update:attachment',
  'open-date-picker',
])

const categories = ['อาหาร', 'เดินทาง', 'ช้อปปิ้ง', 'บิล', 'อื่น ๆ']
const methods = ['เงินสด', 'โอนเงิน', 'บัตรเครดิต', 'E-Wallet']
const accounts = ['เงินสดในมือ', 'กสิกรไทย ••4821', 'ไทยพาณิชย์ ••7730']
</script>

<template>
  <div class="flex flex-col gap-3.5">
    <!-- Amount Box -->
    <div
      class="bg-white border border-[#90CAF9] rounded-[16px] h-[76px] flex items-center justify-center px-4"
    >
      <span class="text-[30px] font-bold text-[#0D47A1] mr-1.5">฿</span>
      <input
        type="text"
        inputmode="decimal"
        :value="amount"
        placeholder="0.00"
        class="w-40 text-center text-[30px] font-bold text-[#0D47A1] bg-transparent focus:outline-none"
        @input="$emit('update:amount', $event.target.value)"
      />
    </div>

    <!-- Title Input -->
    <div class="flex flex-col gap-1.5">
      <label
        v-if="mode === 'detail'"
        class="text-[13px] font-bold text-[#0D47A1]"
      >
        ชื่อรายการ
      </label>
      <input
        type="text"
        :value="title"
        placeholder="ค่าข้าว"
        class="w-full h-11 px-3.5 rounded-[12px] border border-[#90CAF9] bg-white text-[14px] text-[#0D47A1] focus:outline-none focus:border-[#2196F3]"
        @input="$emit('update:title', $event.target.value)"
      />
    </div>

    <!-- Quick Mode -->
    <template v-if="mode === 'quick'">
      <!-- Category Pills -->
      <div class="flex flex-col gap-2">
        <label class="text-[13px] font-bold text-[#0D47A1]">หมวดหมู่</label>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="px-4 py-2 rounded-full text-[13px] font-semibold transition-colors cursor-pointer"
            :class="
              category === cat
                ? 'bg-[#0D47A1] text-white'
                : 'bg-white text-[#0D47A1]'
            "
            @click="$emit('update:category', cat)"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <!-- Payment Method 2x2 -->
      <div class="flex flex-col gap-2">
        <label class="text-[13px] font-bold text-[#0D47A1]">วิธีชำระเงิน</label>
        <div class="grid grid-cols-2 gap-2.5">
          <button
            v-for="m in methods"
            :key="m"
            type="button"
            class="h-12 rounded-[12px] border text-[14px] font-semibold transition-colors cursor-pointer"
            :class="
              method === m
                ? 'bg-[#0D47A1] text-white border-[#0D47A1]'
                : 'bg-white text-[#0D47A1] border-[#90CAF9]'
            "
            @click="$emit('update:method', m)"
          >
            {{ m }}
          </button>
        </div>
      </div>

      <!-- Account Card -->
      <div class="flex flex-col gap-2">
        <label class="text-[13px] font-bold text-[#0D47A1]">ตัดจากบัญชี</label>
        <div
          class="bg-white border border-[#90CAF9] rounded-[14px] p-3 flex items-center gap-3"
        >
          <div class="w-9 h-9 rounded-[10px] bg-[#B0BEC5] shrink-0" />
          <div class="flex-1 min-w-0">
            <div class="text-[14px] font-bold text-[#0D47A1]">
              {{ account }}
            </div>
            <div class="text-[12px] text-[#546E7A]">
              เลือกอัตโนมัติเมื่อจ่ายด้วย{{ method }}
            </div>
          </div>
          <span class="text-[#0D47A1] text-[12px]">▾</span>
        </div>
      </div>

      <!-- Meta line -->
      <button
        type="button"
        class="text-left text-[13px] text-[#4A6580] cursor-pointer"
        @click="$emit('open-date-picker')"
      >
        วันนี้ {{ timeLabel }} น. · แนบสลิป · เพิ่มโน้ต ▾
      </button>
    </template>

    <!-- Detail Mode -->
    <template v-else>
      <div class="grid grid-cols-2 gap-3">
        <div class="flex flex-col gap-1.5">
          <label class="text-[13px] font-bold text-[#0D47A1]">หมวดหมู่</label>
          <select
            :value="category"
            class="h-11 px-3 rounded-[12px] border border-[#90CAF9] bg-white text-[14px] text-[#0D47A1] focus:outline-none"
            @change="$emit('update:category', $event.target.value)"
          >
            <option v-for="cat in categories" :key="cat" :value="cat">
              {{ cat }}
            </option>
          </select>
        </div>

        <div class="flex flex-col gap-1.5">
          <label class="text-[13px] font-bold text-[#0D47A1]">วิธีชำระเงิน</label>
          <select
            :value="method"
            class="h-11 px-3 rounded-[12px] border border-[#90CAF9] bg-white text-[14px] text-[#0D47A1] focus:outline-none"
            @change="$emit('update:method', $event.target.value)"
          >
            <option v-for="m in methods" :key="m" :value="m">
              {{ m }}
            </option>
          </select>
        </div>
      </div>

      <div class="flex flex-col gap-1.5">
        <label class="text-[13px] font-bold text-[#0D47A1]">ตัดจากบัญชี</label>
        <select
          :value="account"
          class="h-11 px-3 rounded-[12px] border border-[#90CAF9] bg-white text-[14px] text-[#0D47A1] focus:outline-none"
          @change="$emit('update:account', $event.target.value)"
        >
          <option v-for="acc in accounts" :key="acc" :value="acc">
            {{ acc }}
          </option>
        </select>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <div class="flex flex-col gap-1.5">
          <label class="text-[13px] font-bold text-[#0D47A1]">วันที่</label>
          <button
            type="button"
            class="h-11 px-3 rounded-[12px] border border-[#90CAF9] bg-white text-left text-[14px] text-[#0D47A1] cursor-pointer"
            @click="$emit('open-date-picker')"
          >
            {{ dateLabel }}
          </button>
        </div>

        <div class="flex flex-col gap-1.5">
          <label class="text-[13px] font-bold text-[#0D47A1]">เวลา</label>
          <button
            type="button"
            class="h-11 px-3 rounded-[12px] border border-[#90CAF9] bg-white text-left text-[14px] text-[#0D47A1] cursor-pointer"
            @click="$emit('open-date-picker')"
          >
            {{ timeLabel }} น.
          </button>
        </div>
      </div>

      <div class="flex flex-col gap-1.5">
        <label class="text-[13px] font-bold text-[#0D47A1]">โน้ต</label>
        <input
          type="text"
          :value="note"
          placeholder="ซื้อของใช้ประจำเดือน"
          class="w-full h-11 px-3.5 rounded-[12px] border border-[#90CAF9] bg-white text-[14px] text-[#0D47A1] focus:outline-none"
          @input="$emit('update:note', $event.target.value)"
        />
      </div>

      <div
        v-if="attachment"
        class="bg-white border border-[#D3E6F8] rounded-[14px] p-3 flex items-center gap-3"
      >
        <div class="w-10 h-10 rounded-[10px] bg-[#E3F2FD] shrink-0" />
        <div class="flex-1 min-w-0">
          <div class="text-[14px] font-bold text-[#0D47A1] truncate">
            {{ attachment }}
          </div>
          <div class="text-[12px] text-[#546E7A]">แนบแล้ว · 0.8 MB</div>
        </div>
        <button
          type="button"
          class="px-3 py-1.5 rounded-[10px] border border-[#90CAF9] text-[13px] font-semibold text-[#0D47A1] cursor-pointer"
          @click="$emit('update:attachment', '')"
        >
          ลบ
        </button>
      </div>
    </template>
  </div>
</template>
