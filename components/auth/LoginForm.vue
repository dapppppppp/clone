<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { Form } from "vee-validate";
import { useAuthStore } from "@/stores/auth";

const authStore = useAuthStore();

const showPassword = ref(false);
const password = ref("");
const username = ref("");

const captchaId = ref<string | null>(null);
const captchaSolution = ref("");
const captchaError = ref<string | null>(null);

const passwordRules = ref([(v: string) => !!v || "Password wajib diisi"]);
const usernameRules = ref([(v: string) => !!v || "Username wajib diisi"]);

const captchaImageUrl = computed(() => {
  if (!captchaId.value) return undefined;

  return `/api/captcha/${captchaId.value}.png`;
});
async function getNewCaptcha() {
  captchaError.value = null;
  captchaSolution.value = "";
  captchaId.value = null;
  try {

    const data = await $fetch<{ captcha_id: string }>(`/api/captcha/new`);
    captchaId.value = data.captcha_id;
  } catch (error) {
    console.error("Gagal memuat CAPTCHA:", error);
    captchaError.value = "Gagal memuat CAPTCHA. Cek proxy/backend.";
  }
}

onMounted(() => {
  getNewCaptcha();
});

async function onSubmit() {
  captchaError.value = null;

  try {
    await authStore.login({
      username: username.value,
      password: password.value,
      captcha_id: captchaId.value,
      captcha_solution: captchaSolution.value,
    });
  } catch (err: any) {
    getNewCaptcha();
    captchaSolution.value = "";

    const errorMessage = err.data?.message || err.message || "Login Gagal";

    if (errorMessage.toLowerCase().includes("captcha")) {
      captchaError.value = errorMessage;
    }
  }
}
</script>

<template>
  <Form @submit="onSubmit" v-slot="{ errors, isSubmitting }" class="mt-5">
    <v-label class="text-subtitle-1 font-weight-semibold pb-2 text-lightText">
      Username
    </v-label>
    <CustomBaseInput
      type="input"
      v-model="username"
      :rules="usernameRules"
      label=""
      placeholder="Masukkan Username"
      variant="outlined"
      density="compact"
      hide-details="auto"
    ></CustomBaseInput>

    <v-label
      class="text-subtitle-1 font-weight-semibold pb-2 text-lightText mt-4"
    >
      Password
    </v-label>
    <CustomBaseInput
      type="input"
      v-model="password"
      :rules="passwordRules"
      label=""
      placeholder="Masukkan Password"
      variant="outlined"
      density="compact"
      hide-details="auto"
      :jenis="showPassword ? 'text' : 'password'"
      :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
      @click:append-inner="showPassword = !showPassword"
    ></CustomBaseInput>

    <v-label
      class="text-subtitle-1 font-weight-semibold pb-2 text-lightText mt-4"
    >
      Captcha
    </v-label>

    <div
      v-if="captchaImageUrl"
      class="d-flex align-center mb-2"
      style="gap: 10px"
    >
      <img
        :src="captchaImageUrl"
        alt="CAPTCHA"
        style="
          border: 1px solid rgba(0, 0, 0, 0.23);
          border-radius: 4px;
          height: 50px;
          background: white;
        "
      />
      <v-btn
        icon="mdi-reload"
        variant="tonal"
        size="small"
        @click="getNewCaptcha"
        title="Muat ulang gambar"
        :disabled="isSubmitting"
      ></v-btn>
    </div>
    <div
      v-else
      class="text-subtitle-1 text-medium-emphasis mb-2"
      style="height: 50px; line-height: 50px"
    >
      <v-progress-circular
        indeterminate
        size="small"
        class="me-2"
      ></v-progress-circular>
      Memuat CAPTCHA...
    </div>

    <CustomBaseInput
      type="input"
      v-model="captchaSolution"
      label=""
      placeholder="Masukkan kode dalam gambar"
      variant="outlined"
      density="compact"
      hide-details="auto"
      autocomplete="off"
      :rules="[(v: string) => !!v || 'Kode verifikasi wajib diisi']"
    ></CustomBaseInput>

    <v-alert
      v-if="captchaError"
      type="error"
      density="compact"
      variant="tonal"
      class="mt-2"
    >
      {{ captchaError }}
    </v-alert>
    <div class="my-3 text-left">
      <span class="text-body-1 text-medium-emphasis">Belum memiliki akun?</span>
      <NuxtLink
        to="/register"
        class="text-primary font-weight-bold ms-1 hover-link"
      >
        <span class="text-body-1 text-medium-emphasis">Daftar di sini</span>
      </NuxtLink>
    </div>

    <v-btn
      size="large"
      :loading="isSubmitting"
      color="primary"
      :disabled="!password || !username || !captchaSolution"
      block
      type="submit"
      flat
    >
      Login
    </v-btn>

    <div v-if="errors.apiError" class="mt-2">
      <v-alert type="error" density="compact" variant="tonal">{{
        errors.apiError
      }}</v-alert>
    </div>
  </Form>
</template>