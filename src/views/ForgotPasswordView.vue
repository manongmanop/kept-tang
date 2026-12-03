
<script setup>
import AuthLayout from '../components/layout/AuthLayout.vue'
import AuthBranding from '../components/sections/auth/AuthBranding.vue'
import ForgotPasswordForm from '../components/sections/auth/ForgotPasswordForm.vue'
</script>

<template>
  <AuthLayout>

    <template #branding>
      <AuthBranding />
    </template>

    <template #content>
      <ForgotPasswordForm />
    </template>

  </AuthLayout>
</template>
