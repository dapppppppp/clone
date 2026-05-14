<script setup lang="ts">
definePageMeta({
  layout: "blank",
});
</script>
<template>
  <div class="pa-3">
    <v-row class="h-100vh mh-100 auth">
      <v-col
        cols="12"
        lg="7"
        xl="8"
        class="d-lg-flex align-center justify-center authentication position-relative login"
      >
        <div class="auth-header pt-lg-6 pt-2 px-sm-6 px-3 pb-lg-6 pb-0">
          <div class="position-relative">
            <div class="logo">
              <NuxtLink to="/">
                <img
                  src="/images/logos/chm-signature.png"
                  style="width: 30%"
                  alt="CHM Logo"
                />
              </NuxtLink>
            </div>
          </div>
        </div>
      </v-col>
      <v-col cols="12" lg="5" xl="4" class="d-flex align-center justify-center">
        <div class="mt-xl-0 mt-5 auth-max-width">
          <h2 class="text-h3 font-weight-bold mb-2">Register</h2>
          <div class="text-subtitle-1 mb-6">
            Silahkan daftar menggunakan data diri Anda.
          </div>
          <AuthRegisterForm />
          <div class="text-center mt-8">
            <p class="mb-0 text-subtitle-1">
              Copyright © 2025 Complain Handling Management
            </p>
          </div>
        </div>
      </v-col>
    </v-row>
  </div>
</template>
<style scoped>
.auth-max-width {
  width: 100%;
  max-width: 400px;
}

.img-logo {
  width: 370px;
}

@media (max-width: 575px) {
  .img-logo {
    width: 240px;
  }
}

@media (max-width: 1199px) {
  .login {
    background: none !important;
  }
}

.login {
  min-height: 100%;
  background: url("/images/backgrounds/chm-bg2.png");
  background-size: cover;
  background-position: center;
  overflow: hidden;
  background-repeat: no-repeat;
}

.authentication::before {
  background: transparent !important;
}
</style>
