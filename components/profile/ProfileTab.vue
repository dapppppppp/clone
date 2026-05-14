<template>
  <v-card elevation="10">
    <v-row class="ma-sm-n2 ma-n1">
      <v-col cols="12" md="4">
        <v-card elevation="10" class="h-100">
          <v-card-item>
            <h5 class="text-h5">Ubah Foto Profil</h5>
            <div class="text-subtitle-1 text-medium-emphasis mt-2">
              Ubah foto profil Anda
            </div>
            <div class="text-center mt-6 mb-6">
              <v-avatar size="120">
                <img
                  v-if="previewPhoto"
                  :src="previewPhoto"
                  height="120"
                  alt="image"
                  cover
                />
              </v-avatar>
            </div>
            <div class="d-flex justify-center">
              <v-btn
                color="primary"
                class="mx-2"
                flat
                @click="openFilePicker"
                :loading="isLoadingUpload"
              >
                Upload
              </v-btn>
              <v-btn
                v-if="selectedFile"
                color="success"
                class="mx-2"
                variant="flat"
                @click="saveImage"
                :loading="isLoadingUpload"
              >
                Simpan
              </v-btn>
              <v-btn
                v-if="selectedFile"
                color="error"
                class="mx-2"
                variant="flat"
                @click="resetImage"
              >
                Batal
              </v-btn>
              <input
                type="file"
                accept="image/*"
                ref="fileInputRef"
                @change="onFileSelected"
                style="display: none"
              />
            </div>
            <div
              class="text-subtitle-1 text-medium-emphasis text-center my-sm-8 my-6"
            >
              Format: JPG, PNG. Max: 2MB.
            </div>
          </v-card-item>
        </v-card>
      </v-col>

      <v-col cols="12" md="8">
        <v-card elevation="10" class="h-100">
          <v-card-item>
            <h5 class="text-h5">Detail Personal</h5>
            <div class="text-subtitle-1 text-medium-emphasis mt-2">
              Informasi Akun Pribadi Anda
            </div>
            <div class="mt-5">
              <v-row>
                <v-col cols="12" md="6">
                  <v-label class="mb-2 font-weight-medium">Nama</v-label>
                  <v-text-field
                    color="primary"
                    variant="outlined"
                    density="compact"
                    v-model="editedUserData.name"
                    :readonly="!isEditing"
                    hide-details
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <v-label class="mb-2 font-weight-medium">Username</v-label>
                  <v-text-field
                    color="primary"
                    variant="outlined"
                    density="compact"
                    v-model="editedUserData.username"
                    :readonly="!isEditing"
                    hide-details
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <v-label class="mb-2 font-weight-medium">Email</v-label>
                  <v-text-field
                    color="primary"
                    variant="outlined"
                    density="compact"
                    v-model="editedUserData.email"
                    :readonly="!isEditing"
                    hide-details
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <v-label class="mb-2 font-weight-medium">Role</v-label>
                  <v-text-field
                    color="primary"
                    variant="outlined"
                    density="compact"
                    :value="displayRole"
                    readonly
                    hide-details
                  ></v-text-field>
                </v-col>
                <v-col cols="12" md="6">
                  <v-label class="mb-2 font-weight-medium"
                    >Instansi</v-label
                  >
                  <v-text-field
                    color="primary"
                    variant="outlined"
                    density="compact"
                    :value="userData.namaInstansi || '-'"
                    readonly
                    hide-details
                  ></v-text-field>
                </v-col>
                <v-col cols="12" md="6">
                  <v-label class="mb-2 font-weight-medium"
                    >Unit Kerja</v-label
                  >
                  <v-text-field
                    color="primary"
                    variant="outlined"
                    density="compact"
                    :value="userData.namaUnitKerja || '-'"
                    readonly
                    hide-details
                  ></v-text-field>
                </v-col>
              </v-row>

              <div class="d-flex justify-end mt-5">
                <v-btn
                  v-if="!isEditing"
                  color="primary"
                  class="me-2"
                  @click="startEditing"
                  flat
                  >Edit Profil</v-btn
                >
                <v-btn
                  v-if="isEditing"
                  color="success"
                  class="me-2"
                  @click="saveProfile"
                  :loading="isLoadingSave"
                  flat
                >
                  Simpan
                </v-btn>
                <v-btn
                  v-if="isEditing"
                  color="secondary"
                  @click="cancelEditing"
                  flat
                  >Batal</v-btn
                >
              </div>
            </div>
          </v-card-item>
        </v-card>
      </v-col>
    </v-row>
  </v-card>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useAuthStore } from "@/stores/auth";
import userService from "@/services/user.service";
import Swal from "sweetalert2";
import { useToast } from "@/composables/useToast";

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
const VALID_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png"];

const authStore = useAuthStore();
const userData = computed(() => authStore.dataUser);
const displayRole = computed(
  () => userData.value?.role?.name || userData.value?.role || "-"
);

const isEditing = ref(false);
const isLoadingSave = ref(false);
const editedUserData = ref({
  id: "",
  name: "",
  username: "",
  email: "",
  foto: "",
  roleId: "",
  idPegawai: "",
  status: "",
  active: "true",
});

const startEditing = () => {
  editedUserData.value = { ...userData.value };
  isEditing.value = true;
};

const cancelEditing = () => {
  isEditing.value = false;
  editedUserData.value = { ...userData.value };
};

const saveProfile = async () => {
  isLoadingSave.value = true;
  try {
    const payload = {
      id: editedUserData.value.id,
      name: editedUserData.value.name,
      username: editedUserData.value.username,
      email: editedUserData.value.email,
      roleId: editedUserData.value.roleId,
      idPegawai: editedUserData.value.idPegawai,
      status: editedUserData.value.status,
      active: editedUserData.value.active,
      foto: editedUserData.value.foto,
    };

    await userService().update(payload);
    await authStore.fetchUser();

    useToast("success", "Profil berhasil diperbarui");
    isEditing.value = false;
  } catch (err: any) {
    Swal.fire({ icon: "error", title: "Gagal", text: getErrorMessage(err) });
  } finally {
    isLoadingSave.value = false;
  }
};

const isLoadingUpload = ref(false);
const fileInputRef = ref<HTMLInputElement | null>(null);
const previewPhoto = ref<string | null>(null);
const selectedFile = ref<File | null>(null);

function getPhotoUrl(foto: string | null) {
  if (!foto) return "/images/profile/user-1.jpg";
  const normalized = foto.replace(/^[\/\\]+/, "").replace(/\\/g, "/");
  return `/api/files?path=${encodeURIComponent("/" + normalized)}`;
}

const openFilePicker = () => {
  fileInputRef.value?.click();
};

const onFileSelected = (event: Event) => {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];
  if (!file) return;

  if (!VALID_IMAGE_TYPES.includes(file.type)) {
    return Swal.fire({
      icon: "error",
      title: "Format Tidak Valid",
      text: "Format file harus JPG, JPEG, atau PNG.",
    });
  }

  if (file.size > MAX_FILE_SIZE) {
    return Swal.fire({
      icon: "error",
      title: "Ukuran Terlalu Besar",
      text: "Ukuran file maksimal adalah 2MB.",
    });
  }

  selectedFile.value = file;
  previewPhoto.value = URL.createObjectURL(file);
};

const saveImage = async () => {
  if (!selectedFile.value) return;
  isLoadingUpload.value = true;

  const formData = new FormData();
  formData.append("file", selectedFile.value);
  formData.append("id", userData.value.id);
  if (userData.value.foto) formData.append("fotoLama", userData.value.foto);

  try {
    await userService().updateFoto(formData);
    await authStore.fetchUser();
    useToast("success", "Foto berhasil diperbarui");
    selectedFile.value = null; 
  } catch (err: any) {
    Swal.fire({ icon: "error", title: "Gagal", text: getErrorMessage(err) });
  } finally {
    isLoadingUpload.value = false;
  }
};

const resetImage = () => {
    selectedFile.value = null;
    previewPhoto.value = getPhotoUrl(userData.value.foto);
    if (fileInputRef.value) fileInputRef.value.value = "";
}

function getErrorMessage(err: any): string {
  return (
    err?.data?.message ||
    err?.message ||
    "Terjadi kesalahan yang tidak terduga"
  );
}

onMounted(async () => {
  try {
    if (!userData.value.id) {
       await authStore.fetchUser();
    }
    
    editedUserData.value = { ...userData.value };
    previewPhoto.value = getPhotoUrl(userData.value.foto);

  } catch (err) {
    console.error("Gagal memuat data pengguna:", err);
    useToast("error", "Gagal memuat data profil");
  }
});
</script>

