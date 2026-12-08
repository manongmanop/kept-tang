<script setup>
defineProps({
  title: {
    type: String,
    default: 'ข้อมูลเชิงลึก'
  },
  message: {
    type: String,
    default: 'ออมได้ 36% ของรายรับ ดีกว่าเดือนก่อน 5.7 จุด ค่าอาหารสูงสุด ลองตั้งเพดานสัปดาห์ละ ฿2,400'
  }
})
</script>

<template>
  <section class="rounded-3xl bg-[#164DA3] p-6 text-white shadow-sm">
    <h3 class="font-bold">{{ title }}</h3>
    <p class="mt-3 text-sm leading-7 text-blue-50">
      {{ message }}
    </p>
  </section>
</template>