<script setup lang="ts">
import { ref } from "vue";
import userService from "@/services/user.service";

definePageMeta({
  layout: "blank",
});

const { forgotPassword } = userService();
const showModal = ref(false);
const email = ref("");
const errorMsg = ref<string | null>(null);
const successMsg = ref<string | null>(null);
const isLoading = ref(false);

async function handleForgotPassword() {
  errorMsg.value = null;
  successMsg.value = null;

  if (!email.value) {
    errorMsg.value = "Email tidak boleh kosong.";
    useToast("error", errorMsg.value);
    return;
  }

  const emailRegex = /.+@.+\..+/;
  if (!emailRegex.test(email.value)) {
    errorMsg.value = "Format email tidak valid (contoh: user@gmail.com)";
    useToast("error", errorMsg.value);
    return;
  }

  isLoading.value = true;
  
  try {
    const res: any = await forgotPassword({ email: email.value });

    if (res.data.success === false) {
      errorMsg.value = res.data.message || "Terjadi kesalahan";
      useToast("error", errorMsg.value);
    } else {
      successMsg.value = res.data.message || "Instruksi telah dikirim.";
      useToast("success", successMsg.value);
      email.value = "";
      setTimeout(() => {
        showModal.value = false;
        successMsg.value = null;
      }, 3000);
    }

  } catch (err: any) {
    errorMsg.value = err.response?.data?.message || "Gagal terhubung ke server.";
    useToast("error", errorMsg.value);
  } finally {
    isLoading.value = false;
  }
}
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
          <h2 class="text-h3 font-weight-bold mb-2">Login</h2>
          <div class="text-subtitle-1 mb-6">
            Silahkan login menggunakan username dan password Anda.
          </div>

          <AuthLoginForm />

          <div class="d-flex justify-end mt-2">
            <a
              @click.prevent="showModal = true"
              class="text-primary text-decoration-none"
              style="cursor: pointer"
            >
              Lupa Password?
            </a>
          </div>
          <div class="text-center mt-8">
            <p class="mb-0 text-subtitle-1">
              Copyright © 2025 Complain Handling Management
            </p>
          </div>

          <v-dialog v-model="showModal" max-width="500px" persistent>
            <v-card>
              <v-card-title>
                <span class="text-h5">Lupa Password</span>
              </v-card-title>
              <v-card-text>
                <p class="mb-4">
                  Masukkan email Anda. Kami akan mengirimkan link reset password
                  ke email yang terdaftar pada akun tersebut.
                </p>
                <v-text-field
                  v-model="email"
                  label="Email"
                  type="email"
                  variant="outlined"
                  density="compact"
                  :disabled="isLoading"
                  @keydown.enter="handleForgotPassword"
                ></v-text-field>

                <v-alert
                  v-if="errorMsg"
                  type="error"
                  density="compact"
                  variant="tonal"
                  class="mt-2"
                >
                  {{ errorMsg }}
                </v-alert>
                <v-alert
                  v-if="successMsg"
                  type="success"
                  density="compact"
                  variant="tonal"
                  class="mt-2"
                >
                  {{ successMsg }}
                </v-alert>

              </v-card-text>
              <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn
                  variant="text"
                  @click="showModal = false"
                  :disabled="isLoading"
                >
                  Batal
                </v-btn>
                <v-btn
                  color="primary"
                  @click="handleForgotPassword"
                  :loading="isLoading"
                  :disabled="isLoading"
                >
                  Kirim
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-dialog>
          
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