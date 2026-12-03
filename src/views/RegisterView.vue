<script setup>
import AuthLayout from '../components/layout/AuthLayout.vue'
import AuthBranding from '../components/sections/auth/AuthBranding.vue'
import RegisterForm from '../components/sections/auth/RegisterForm.vue'
</script>

<template>
  <AuthLayout>

    <template #branding>
      <AuthBranding />
    </template>

    <template #content>
      <RegisterForm />
    </template>

  </AuthLayout>
</template>