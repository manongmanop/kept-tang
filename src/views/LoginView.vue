<script setup>
import AuthLayout from '../components/layout/AuthLayout.vue'
import AuthBranding from '../components/sections/auth/AuthBranding.vue'
import LoginForm from '../components/sections/auth/LoginForm.vue'
</script>

<template>
  <AuthLayout>

    <template #branding>
      <AuthBranding />
    </template>

    <template #content>
      <LoginForm />
    </template>

  </AuthLayout>
</template>