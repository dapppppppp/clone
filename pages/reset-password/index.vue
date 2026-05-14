<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import userService from "@/services/user.service";

definePageMeta({
  layout: "blank",
});

const { submitResetPassword, validateResetToken } = userService();
const route = useRoute();
const router = useRouter();

const token = ref<string | null>(null);
const password = ref("");
const confirmPassword = ref("");
const submitError = ref<string | null>(null);
const successMsg = ref<string | null>(null);
const isLoading = ref(false);

const showPassword = ref(false);
const showConfirmPassword = ref(false);

const isValidating = ref(true);
const canShowForm = ref(false);
const validationError = ref<string | null>(null);

onMounted(async () => {
  const queryToken = route.query.token as string | undefined;
  
  if (!queryToken) {
    isValidating.value = false;
    validationError.value = "Link reset tidak valid atau token tidak ditemukan.";
    return;
  }
  
  token.value = queryToken;

  try {
    await validateResetToken(token.value, {
        onError: () => {} 
    });
    
    canShowForm.value = true;
  } catch (err: any) {
    canShowForm.value = false;
    validationError.value = "Link ini tidak valid atau sudah kadaluarsa.";
  } finally {
    isValidating.value = false;
  }
});

async function handleSubmit() {
  submitError.value = null;
  successMsg.value = null;

  if (password.value !== confirmPassword.value) {
    submitError.value = "Password dan konfirmasi password tidak cocok.";
    return;
  }
  if (password.value.length < 6) {
    submitError.value = "Password minimal harus 6 karakter.";
    return;
  }

  isLoading.value = true;
  try {
    await submitResetPassword({
      token: token.value!, 
      newPassword: password.value,
    });

    successMsg.value =
      "Password berhasil diperbarui! Anda akan diarahkan ke halaman login...";
    canShowForm.value = false;
    
    setTimeout(() => {
      router.push("/login");
    }, 3000);

  } catch (err: any) {
    submitError.value = err.data?.message || "Terjadi kesalahan.";
  } finally {
    isLoading.value = false;
  }
}
</script>

<template>
  <div class="pa-3">
    <v-row class="h-100vh mh-100" justify="center" align="center">
      <v-col cols="12" sm="10" md="8" lg="6" xl="4">
        <div class="auth-max-width mx-auto">
          
          <div class="text-center mb-6">
            <img src="/images/logos/chm-logo.png" class="auth-logo" />
          </div>

          <v-card elevation="6" class="pa-6 pa-sm-8">
            <div v-if="isValidating" class="text-center">
              <v-progress-circular indeterminate color="primary"></v-progress-circular>
              <p class="mt-4">Memvalidasi link...</p>
            </div>

            <div v-else-if="validationError" class="text-center">
              <v-icon size="60" color="error">mdi-alert-circle-outline</v-icon>
              <h2 class="text-h4 font-weight-bold my-4">Link Tidak Valid</h2>
              <p class="text-subtitle-1 mb-6">
                {{ validationError }}
              </p>
              <v-btn
                color="primary"
                size="large"
                block
                flat
                @click="router.push('/login')"
              >
                Kembali ke Login
              </v-btn>
            </div>

            <div v-else-if="canShowForm">
              <h2 class="text-h3 font-weight-bold mb-2">Buat Password Baru</h2>
              <div class="text-subtitle-1 mb-6">
                Masukkan password baru Anda di bawah ini.
              </div>

              <v-form @submit.prevent="handleSubmit">
                <v-text-field
                  v-model="password"
                  label="Password Baru"
                  :type="showPassword ? 'text' : 'password'"
                  variant="outlined"
                  color="primary"
                  :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
                  @click:append-inner="showPassword = !showPassword"
                  :rules="[(v: string) => !!v || 'Password baru harus diisi']"
                ></v-text-field>

                <v-text-field
                  v-model="confirmPassword"
                  label="Konfirmasi Password Baru"
                  :type="showConfirmPassword ? 'text' : 'password'"
                  variant="outlined"
                  color="primary"
                  :append-inner-icon="showConfirmPassword ? 'mdi-eye-off' : 'mdi-eye'"
                  @click:append-inner="showConfirmPassword = !showConfirmPassword"
                  :rules="[(v: string) => !!v || 'Konfirmasi password harus diisi']"
                ></v-text-field>

                <v-btn
                  type="submit"
                  color="primary"
                  size="large"
                  block
                  flat
                  :loading="isLoading"
                  :disabled="isLoading"
                >
                  Update Password
                </v-btn>
              </v-form>
            </div>

            <v-alert
              v-if="submitError"
              type="error"
              class="mt-4"
              variant="tonal"
            >
              {{ submitError }}
            </v-alert>
            
            <v-alert
              v-if="successMsg"
              type="success"
              class="mt-4"
              variant="tonal"
            >
              {{ successMsg }}
            </v-alert>

          </v-card>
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

.auth-logo {
  width: 150px; 
}
</style>