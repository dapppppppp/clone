<template>
  <v-card elevation="2">
    <!-- Header -->
    <div class="d-sm-flex align-center bg-primary px-6 rounded-t-md">
      <v-icon start>mdi-ticket-outline</v-icon>
      <v-card-title class="px-2">Buat Komplain</v-card-title>
    </div>

    <v-card-text class="pa-6">
      <v-form ref="formRef" v-model="valid" @submit.prevent>
        <v-row>
          <v-col cols="12" sm="6">
            <v-label class="my-2 font-weight-medium"
              >Nama Pelapor<span style="color: #d32f2f; font-weight: bold"
                >*</span
              ></v-label
            >
            <CustomBaseInput
              type="input"
              v-model="dataUser.name"
              label=""
              variant="outlined"
              prepend-inner-icon="mdi-account-circle"
              density="comfortable"
              hide-details="auto"
              readonly
            ></CustomBaseInput>
          </v-col>

          <v-col cols="12" sm="6">
            <v-label class="my-2 font-weight-medium"
              >Tanggal dan Waktu Kejadian<span
                style="color: #d32f2f; font-weight: bold"
                >*</span
              ></v-label
            >
            <v-row>
              <v-col cols="8">
                <CustomDatePicker
                  type="input"
                  v-model="tgl"
                  label=""
                  variant="outlined"
                  prepend-inner-icon="mdi-calendar"
                  density="comfortable"
                  hide-details="auto"
                  :hide-header="true"
                ></CustomDatePicker>
              </v-col>
              <v-col cols="4" class="pl-0">
                <v-menu
                  v-model="menuJam"
                  :close-on-content-click="false"
                  location="bottom"
                >
                  <template #activator="{ props }">
                    <v-text-field
                      v-bind="props"
                      v-model="jam"
                      label=""
                      prepend-inner-icon="mdi-clock-time-four-outline"
                      variant="outlined"
                      density="comfortable"
                      hide-details="auto"
                      class="rounded"
                      readonly
                    />
                  </template>
                  <div class="pa-2">
                    <v-time-picker v-model="tempJam" format="24hr" full-width />
                  </div>
                </v-menu>
              </v-col>
            </v-row>
          </v-col>

          <v-col cols="12" sm="6">
            <v-label class="my-2 font-weight-medium"
              >Jenis Komplain<span style="color: #d32f2f; font-weight: bold"
                >*</span
              ></v-label
            >
            <CustomBaseInput
              type="autocomplete"
              v-model="editedItem.jenisKomplainID"
              :rules="[(v) => !!v || 'Jenis Komplain wajib diisi !']"
              :items="listJenisKomplain"
              item-title="nama"
              item-value="id"
              label=""
              variant="outlined"
              prepend-inner-icon="mdi-format-list-bulleted-type"
              placeholder="Pilih jenis komplain yang sesuai"
              no-data-text="Data Tidak Ditemukan"
              density="comfortable"
              hide-details="auto"
              clearable
            ></CustomBaseInput>
          </v-col>
          <v-col cols="12" sm="6" v-if="dataUser.role.id == 'HA05'"></v-col>
          <v-col cols="12" sm="6" v-if="dataUser.role.id !== 'HA05'">
            <v-label class="my-2 font-weight-medium"
              >Sumber Komplain<span style="color: #d32f2f; font-weight: bold"
                >*</span
              ></v-label
            >
            <CustomBaseInput
              type="autocomplete"
              v-model="editedItem.sumberKomplainID"
              :rules="[(v) => !!v || 'Sumber Komplain wajib diisi !']"
              :items="listSumberKomplain"
              item-title="nama"
              item-value="id"
              label=""
              variant="outlined"
              prepend-inner-icon="mdi-source-branch"
              placeholder="Dari mana Anda mengetahui informasi ini?"
              no-data-text="Data Tidak Ditemukan"
              density="comfortable"
              hide-details="auto"
              clearable
            ></CustomBaseInput>
          </v-col>

          <v-col cols="12" sm="6">
            <v-label class="my-2 font-weight-medium"
              >Alamat Kejadian<span style="color: #d32f2f; font-weight: bold"
                >*</span
              ></v-label
            >
            <CustomBaseInput
              type="textarea"
              v-model="editedItem.alamatKomplain"
              :rules="[(v) => !!v || 'Alamat Kejadian wajib diisi !']"
              placeholder="Jl. Buah Buahan No.123, Desa Sukamaju, Kec. Batu, Kota Batu, Jawa Timur"
              label=""
              variant="outlined"
              auto-grow
              :rows="2"
              density="comfortable"
              hide-details="auto"
            ></CustomBaseInput>

            <v-label class="my-2 font-weight-medium"
              >Lokasi Kejadian<span style="color: #d32f2f; font-weight: bold"
                >*</span
              ></v-label
            >
            <v-alert
              v-if="coordinate === '-7.865978253626711, 112.51337697728229'"
              type="warning"
              variant="tonal"
              density="compact"
              class="mb-3 rounded-md"
            >
              Silakan tag lokasi kejadian pada peta
            </v-alert>
            <v-alert
              v-else
              type="success"
              variant="tonal"
              density="compact"
              class="mb-3 rounded-md"
            >
              {{ coordinate }}
            </v-alert>
            <v-btn
              color="success"
              prepend-icon="mdi-map-marker-plus"
              block
              size="large"
              variant="flat"
              @click="openMap"
            >
              Tag Lokasi di Peta
            </v-btn>
          </v-col>

          <v-col cols="12" sm="6" class="mt-4">
            <ClientOnly>
              <LMap
                v-if="mapReady"
                ref="lmap"
                :center="map.center"
                :zoom="18"
                style="height: 225px; z-index: 0"
                :options="map.options"
                @click="onMapClick"
              >
                <LTileLayer :url="map.tileLayer.url" />
                <LMarker
                  :lat-lng="[map.marker.latitude, map.marker.longitude]"
                  :draggable="true"
                  @dragend="onMarkerDragEnd"
                />
              </LMap>
              <div
                v-else
                style="
                  height: 225px;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  background: #f5f5f5;
                "
              >
                <v-progress-circular
                  indeterminate
                  color="primary"
                ></v-progress-circular>
              </div>
            </ClientOnly>
          </v-col>

          <v-col cols="12" sm="6">
            <v-label class="my-2 font-weight-medium"
              >Isi Laporan/Deskripsi Laporan<span
                style="color: #d32f2f; font-weight: bold"
                >*</span
              ></v-label
            >
            <CustomBaseInput
              type="textarea"
              v-model="editedItem.deskripsiKomplain"
              :rules="[(v) => !!v || 'Isi Komplain wajib diisi !']"
              placeholder="Ceritakan masalah yang Anda alami: Apa yang terjadi? Siapa yang terlibat? Kapan kejadiannya? Di mana lokasinya? Bagaimana kronologinya? Mengapa hal ini penting?"
              label=""
              variant="outlined"
              auto-grow
              :rows="5.3"
              density="comfortable"
              hide-details="auto"
            ></CustomBaseInput>
          </v-col>

          <v-col cols="12" sm="6">
            <v-label class="my-2 font-weight-medium"
              >Unggah Bukti Pendukung<span
                style="color: #d32f2f; font-weight: bold"
                >*</span
              ></v-label
            >
            <div
              v-if="listEvidence.length < 5"
              class="drop-zone mb-4"
              @drop.prevent="onDrop"
              @dragover.prevent
            >
              <label class="w-100">
                <v-card
                  style="
                    border: 2px dashed #ccc;
                    cursor: pointer;
                    border-radius: 8px;
                  "
                  elevation="0"
                  variant="outlined"
                >
                  <v-card-text
                    style="
                      display: flex;
                      flex-direction: column;
                      align-items: center;
                      justify-content: center;
                      min-height: 120px;
                      padding: 16px !important;
                    "
                  >
                    <v-icon size="48" color="primary" class="mb-2">
                      mdi-plus-circle-outline
                    </v-icon>
                    <div class="text-body-2 text-center mb-1">
                      Seret & lepaskan file atau klik untuk memilih
                    </div>
                    <div class="text-caption text-center text-medium-emphasis">
                      JPG, JPEG, PNG, WEBP • Maks. 5MB per file
                    </div>
                  </v-card-text>
                </v-card>
                <input
                  type="file"
                  multiple
                  accept=".jpg,.jpeg,.png,.webp"
                  @change="onFilePickedMultiple"
                  style="display: none"
                />
              </label>
            </div>

            <v-row dense>
              <v-col
                v-for="(x, i) in listEvidence"
                :key="x.tempId"
                cols="6"
                sm="4"
                md="3"
                lg="2"
              >
                <div
                  class="thumb-wrapper position-relative d-flex align-center justify-center"
                  style="aspect-ratio: 1; background-color: #f5f5f5"
                >
                  <video
                    v-if="x.ext === 'mp4'"
                    :src="previewSrc(x)"
                    muted
                    playsinline
                    controls
                    class="thumb-media w-100 h-100"
                    style="object-fit: cover"
                  ></video>

                  <img
                    v-else
                    :src="previewSrc(x)"
                    @error="onImgError"
                    alt="evidence"
                    class="thumb-media w-100 h-100"
                    style="object-fit: cover"
                  />

                  <v-progress-circular
                    v-if="x.uploading"
                    indeterminate
                    size="32"
                    width="3"
                    color="primary"
                    class="position-absolute"
                  />
                </div>

                <div class="d-flex justify-center">
                  <v-btn
                    icon="mdi-delete"
                    size="small"
                    color="error"
                    variant="text"
                    @click="removeRowUpload(x, i)"
                  />
                </div>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-form>
    </v-card-text>
    <v-divider />
    <v-card-actions class="justify-end mt-2">
      <v-spacer />
      <v-btn
        color="grey"
        variant="tonal"
        prepend-icon="mdi-close"
        @click="onCancel"
        size="large"
        class="px-4"
      >
        Batal
      </v-btn>
      <v-btn
        color="primary"
        variant="flat"
        prepend-icon="mdi-content-save"
        @click="saveValidate"
        size="large"
        class="px-4"
      >
        Simpan Komplain
      </v-btn>
    </v-card-actions>
  </v-card>

  <MapCoordinateField
    ref="refCoordinate"
    v-show="false"
    v-model="coordinate"
    @listen="listenLocation"
    readonly
    label="Coordinate"
    variant="outlined"
    density="comfortable"
  />
</template>
<script setup lang="ts">
import Swal from "sweetalert2";
import jenisKomplainService from "@/services/jenisKomplain.service";
import sumberKomplainService from "@/services/sumber_komplain.service";
import komplainHandlingService from "@/services/handlingKomplain.service";
import { tanggal } from "@/mixins/tanggal";
const authStore = useAuthStore();
const dataUser = computed(() => authStore.dataUser);
const router = useRouter();
const route = useRoute();

definePageMeta({
  layout: "admin",
  middleware: ["auth"],
});

const formRef: any = ref(null);
const valid = ref(false);

const coordinate = ref("-7.865978253626711, 112.51337697728229"); // default balaikota amongtani batu
const menu = ref(false);
const menuJam = ref(false);
const listJenisKomplain = ref([]);
const listSumberKomplain = ref([]);
const editedItem: any = ref({});
const locationSel = reactive({
  display_name: "",
});
const modeform = ref("");
const tgl = ref(new Date().toISOString().substr(0, 10));
const id_komplain = ref("");
const data_edit = ref({});
const maxDate = ref(new Date().toISOString().substr(0, 10));

const fileInput = ref(null);
const refCoordinate: any = ref(null);

const map = reactive({
  center: [
    parseFloat(getCoordinate(coordinate.value).latitude),
    parseFloat(getCoordinate(coordinate.value).longitude),
  ],
  zoom: 18,
  options: {
    zoomControl: true,
    attributionControl: false,
  },
  tileLayer: {
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  },
  marker: {
    latitude: parseFloat(getCoordinate(coordinate.value).latitude),
    longitude: parseFloat(getCoordinate(coordinate.value).longitude),
  },
});
const mapReady = ref(false);

onMounted(async () => {
  getJenisKomplain();
  getSumberKomplain();
  id_komplain.value = (route.query.id || "").toString();
  if (id_komplain.value) {
    await getEdit();
  }
  mapReady.value = true;
});

const isMounted = ref(false);
onMounted(() => (isMounted.value = true));
onUnmounted(() => (isMounted.value = false));

watch(coordinate, async (newCoord) => {
  if (!isMounted.value) return;
  const coord = getCoordinate(newCoord);
  map.marker.latitude = parseFloat(coord.latitude);
  map.marker.longitude = parseFloat(coord.longitude);
  map.center = [parseFloat(coord.latitude), parseFloat(coord.longitude)];

  const address = await getAddressFromCoordinate(
    parseFloat(coord.latitude),
    parseFloat(coord.longitude)
  );
  if (address) {
    editedItem.value.alamatKomplain = address;
  }
});
const computedDateFormatted = computed(() => formatDate(tgl.value));
function formatDate(dateStr: any) {
  if (!dateStr) return "";
  const [year, month, day] = dateStr.split("-");
  return `${day}/${month}/${year}`;
}

function getCoordinate(val: any) {
  if (!val) return { latitude: 0, longitude: 0 };
  const res = val.split(",");
  return { latitude: res[0], longitude: res[1] };
}

// Fungsi untuk mendapatkan waktu saat ini dalam format HH:mm
function getCurrentTime() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

const jam = ref(getCurrentTime());
const tempJam = ref(getCurrentTime());
let timePickerTimeout: any = null;

watch(menuJam, (newVal) => {
  if (newVal) {
    tempJam.value = jam.value;
  } else {
    if (timePickerTimeout) {
      clearTimeout(timePickerTimeout);
      timePickerTimeout = null;
    }
  }
});

watch(tempJam, (newVal) => {
  if (menuJam.value && newVal) {
    jam.value = newVal;

    if (timePickerTimeout) {
      clearTimeout(timePickerTimeout);
    }
    timePickerTimeout = setTimeout(() => {
      menuJam.value = false;
      timePickerTimeout = null;
    }, 100);
  }
});

async function getAddressFromCoordinate(
  lat: number,
  lng: number
): Promise<string> {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
    );
    const data = await response.json();
    return data.display_name || "";
  } catch (error) {
    console.error("Error fetching address:", error);
    return "";
  }
}
async function getEdit() {
  try {
    await komplainHandlingService()
      .retrieveById(id_komplain.value)
      .then((res: any) => {
        if (res.data.id) {
          editedItem.value = res.data;
          tgl.value = tanggal.methods.dateTanggal(
            editedItem.value.tanggalKomplain
          );
          jam.value = tanggal.methods.minimal_time_format_no_timezone(
            editedItem.value.tanggalKomplain
          );
          coordinate.value =
            editedItem.value.latitude && editedItem.value.longitude
              ? `${editedItem.value.latitude},${editedItem.value.longitude}`
              : "-7.4478,112.7183";
        }

        listEvidence.value = [];
        if (editedItem.value.evidence) {
          listEvidence.value = (editedItem.value.evidence || []).map(
            (ev: any) => ({
              tempId: ev.id,
              id: ev.id,
              name: ev.name || "evidence",
              ext: (ev.pathEvidence || "").split(".").pop() || "",
              previewUrl: ev.pathEvidence
                ? `/api/files?path=${encodeURIComponent(ev.pathEvidence)}`
                : undefined,
              pathEvidence: ev.pathEvidence,
              uploading: false,
              error: null,
            })
          );
        }
      });
  } catch (e) {
    console.error(e);
  }
}
function getJenisKomplain() {
  jenisKomplainService()
    .retrieveAll({})
    .then((res: any) => {
      listJenisKomplain.value = res.data || [];
    });
}

function getSumberKomplain() {
  sumberKomplainService()
    .retrieveAll({})
    .then((res: any) => {
      listSumberKomplain.value = res.data || [];
    });
}

function openMap() {
  refCoordinate.value.textPrependInnerClick();
}
function listenLocation(val: any) {
  Object.assign(locationSel, val || {});
  if (locationSel?.display_name) {
    editedItem.value.alamatKomplain = locationSel.display_name;
  }
}

type EvidenceView = {
  tempId: string;
  name: string;
  ext: string;
  previewUrl?: string | null;
  uploading: boolean;
  error?: string | null;
  pathEvidence?: string;
  id?: null;
};

const listEvidence = ref<EvidenceView[]>([]);

function pickPath(res: any): string {
  const d = res?.data ?? res;
  const payload = d?.data ?? d?.result ?? d;
  const obj = Array.isArray(payload) ? payload[0] : payload;
  let path =
    obj?.pathEvidence ??
    obj?.path_evidence ??
    obj?.path ??
    obj?.filePath ??
    obj?.url ??
    obj?.Location ??
    obj?.location ??
    obj?.file?.url ??
    "";
  if (!path && (obj?.filename || obj?.fileName)) {
    path = `/uploads/${obj.filename || obj.fileName}`;
  }
  if (!path) {
    const candidates: string[] = [];
    const exts = /\.(png|jpe?g|mp4)(\?.*)?$/i;

    const scan = (v: any) => {
      if (typeof v === "string") {
        if (v.startsWith("http") || v.includes("/uploads/") || exts.test(v)) {
          candidates.push(v);
        }
      } else if (Array.isArray(v)) {
        v.forEach(scan);
      } else if (v && typeof v === "object") {
        Object.values(v).forEach(scan);
      }
    };

    scan(payload);
    path = candidates[0] || "";
  }

  return path || "";
}

async function onFilePickedMultiple(e: any) {
  const input = e?.target as HTMLInputElement;
  const files = input?.files ? Array.from(input.files) : [];
  if (!files.length) return;

  await uploadFiles(files);

  input.value = "";
}

function validateFiles(files: File[]) {
  const validFiles: File[] = [];
  const maxSize = 5 * 1024 * 1024;
  const allowedTypes = new Set([
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
  ]);
  let invalidCount = 0;
  let oversizedCount = 0;
  let maxLimitCount = 0;

  for (const file of files) {
    if (!allowedTypes.has(file.type)) {
      invalidCount++;
      continue;
    }
    if (file.size > maxSize) {
      oversizedCount++;
      continue;
    }
    if (listEvidence.value.length + validFiles.length >= 5) {
      maxLimitCount++;
      continue;
    }
    validFiles.push(file);
  }

  return { validFiles, invalidCount, oversizedCount, maxLimitCount };
}

async function uploadFiles(files: File[]) {
  const { validFiles, invalidCount, oversizedCount, maxLimitCount } =
    validateFiles(files);

  if (invalidCount > 0) {
    useToast(
      "error",
      `${invalidCount} file tidak didukung. Hanya JPG, JPEG, PNG, WEBP yang diperbolehkan.`
    );
  }

  if (oversizedCount > 0) {
    useToast(
      "error",
      `${oversizedCount} file terlalu besar. Maksimal 5MB per file.`
    );
  }

  if (maxLimitCount > 0) {
    useToast(
      "warning",
      `Hanya diperbolehkan maksimal 5 file. ${maxLimitCount} file dilewati.`
    );
  }

  if (validFiles.length > 0) {
    for (const file of validFiles) {
      await uploadSingleFile(file);
    }
    if (invalidCount === 0 && oversizedCount === 0 && maxLimitCount === 0) {
      useToast("success", "Bukti file berhasil ditambahkan.");
    }
  }
}

async function uploadSingleFile(file: File) {
  const name = file.name || "evidence";
  const ext = (name.split(".").pop() || "").toLowerCase();

  const tempId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const item: EvidenceView = {
    tempId,
    name,
    ext,
    previewUrl: null,
    uploading: true,
    error: null,
    id: null,
  };
  listEvidence.value.push(item);

  const reader = new FileReader();
  reader.onload = (e) => {
    const found = listEvidence.value.find((x) => x.tempId === tempId);
    if (found) {
      found.previewUrl = e.target?.result as string;
    }
  };
  reader.onerror = () => {
    const found = listEvidence.value.find((x) => x.tempId === tempId);
    if (found) {
      found.previewUrl = null;
    }
  };
  reader.readAsDataURL(file);

  try {
    const fd = new FormData();
    fd.append("file", file);

    const res = await komplainHandlingService().uploadBukti(fd);
    const path = pickPath(res);

    if (!path) {
      throw new Error("Path bukti tidak ditemukan");
    }

    const found = listEvidence.value.find((x) => x.tempId === tempId);
    if (found) {
      found.uploading = false;
      found.error = null;
      found.pathEvidence = path;
      if (found.previewUrl?.startsWith("blob:")) {
        URL.revokeObjectURL(found.previewUrl);
      }
      found.previewUrl = `/api/files?path=${encodeURIComponent("/" + path)}`;
    }
  } catch (err: any) {
    const found = listEvidence.value.find((x) => x.tempId === tempId);
    if (found) {
      found.uploading = false;
      found.error = err?.message || "Upload gagal";
    }
  }
}
const runtime: any = useRuntimeConfig?.() || { public: {} as any };
const fileBase: any = runtime.public?.fileBaseUrl || "";

function previewSrc(x: EvidenceView) {
  if (x.previewUrl) return x.previewUrl;

  if (x.pathEvidence) {
    return `/api/files?path=${encodeURIComponent(x.pathEvidence)}`;
  }

  return "";
}

function onImgError(ev: any) {
  ev.target.src = "/images/backgrounds/preview-img.png";
}

async function removeRowUpload(item: EvidenceView, index: number) {
  if (item.previewUrl?.startsWith("blob:"))
    URL.revokeObjectURL(item.previewUrl);
  listEvidence.value.splice(index, 1);

  await komplainHandlingService().deleteBukti({
    pathFile: item.pathEvidence,
    id: item.id ? item.id : null,
  });
}

async function onDrop(event: DragEvent) {
  const files = event.dataTransfer?.files;
  if (files && files.length > 0) {
    await uploadFiles(Array.from(files));
  }
}
async function saveValidate() {
  let formOk = true;
  if (formRef.value?.validate) {
    const res = await formRef.value.validate();
    formOk = !!(res?.valid ?? res);
  }
  if (!formOk) return;

  if (!listEvidence.value.length) {
    await Swal.fire({
      title: "Maaf",
      text: "Lampiran bukti wajib diisi!",
      icon: "error",
    });
    return;
  }

  const stillUploading = listEvidence.value.some((x) => x.uploading);
  if (stillUploading) {
    await Swal.fire({
      title: "Tunggu",
      text: "Masih ada bukti yang diunggah. Mohon tunggu sampai selesai.",
      icon: "info",
    });
    return;
  }

  await save();
}

async function save() {
  const coord = getCoordinate(coordinate.value);
  const evidencePayload = listEvidence.value
    .filter((x) => x.pathEvidence && !x.error)
    .map((x) => ({
      id: x.id,
      pathEvidence: x.pathEvidence!,
      name: x.name,
    }));

  if (!evidencePayload.length) {
    await Swal.fire({
      title: "Maaf",
      text: "Path bukti belum ada. Pastikan upload berhasil.",
      icon: "error",
    });
    return;
  }

  const postBody = {
    id: editedItem.value.id,
    statusKomplainID: editedItem.value.statusKomplainID,
    idUser: dataUser.value.id,
    jenisKomplainID: editedItem.value.jenisKomplainID,
    deskripsiKomplain: editedItem.value.deskripsiKomplain,
    alamatKomplain: editedItem.value.alamatKomplain,
    longitude: parseFloat(coord.longitude) || 0,
    latitude: parseFloat(coord.latitude) || 0,
    tanggalKomplain: `${tgl.value} ${jam.value}`,
    sumberKomplainID: editedItem.value.sumberKomplainID,
    evidence: evidencePayload,
  };

  const { isConfirmed } = await Swal.fire({
    title: "Simpan Komplain",
    text: "Apakah Anda yakin menyimpan tiket / komplain ?",
    icon: "question",
    showCancelButton: true,
    confirmButtonColor: "#3498db",
    cancelButtonColor: "#95a5a6",
    confirmButtonText: "Ya",
    cancelButtonText: "Batal",
  });
  if (!isConfirmed) return;

  try {
    const response = await komplainHandlingService().save(postBody);
    if (response?.data?.id) {
      await Swal.fire({
        title: "Berhasil",
        text: response?.message || "Data tersimpan",
        icon: "success",
      });
      reset();
      router.push("/komplain/daftar-komplain/");
    } else {
      await Swal.fire({
        title: "Gagal",
        text: response?.message || "Gagal menyimpan data",
        icon: "error",
      });
    }
  } catch (e: any) {
    console.error(e);
    await Swal.fire({
      title: "Gagal",
      text: e?.message || "Terjadi kesalahan",
      icon: "error",
    });
  }
}

function reset() {
  editedItem.value.jenisKomplainID = "";
  editedItem.value.deskripsiKomplain = "";
  editedItem.value.alamatKomplain = "";
  editedItem.value.sumberKomplainID = "";

  tgl.value = new Date().toISOString().substr(0, 10);
  jam.value = getCurrentTime();
  tempJam.value = getCurrentTime();
  modeform.value = "";
  listEvidence.value = [];
  data_edit.value = {};
  id_komplain.value = "";
  coordinate.value = "-7.865978253626711, 112.51337697728229";

  nextTick(() => formRef.value?.resetValidation?.());
}

function onCancel() {
  reset();
  router.push("/komplain/daftar-komplain/");
}

function onMapClick(e: any) {
  const { lat, lng } = e.latlng;
  coordinate.value = `${lat},${lng}`;
}

function onMarkerDragEnd(e: any) {
  const { lat, lng } = e.target.getLatLng();
  coordinate.value = `${lat},${lng}`;
}
</script>

<style scoped>
.thumb {
  position: relative;
  width: 150px;
  height: 150px;
  border: 1px solid #ccc;
  border-radius: 7px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fafafa;
}
.thumb img,
.thumb video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.thumb-spinner {
  position: absolute;
  top: 6px;
  left: 6px;
}
.thumb-badge {
  position: absolute;
  bottom: 6px;
  left: 6px;
}

.add-file-ulasan {
  height: 130px;
  border: 1px dashed rgb(180, 180, 180);
  border-radius: 10px;
}
.add-file-ulasan:hover {
  cursor: pointer;
  background-color: rgba(231, 231, 231, 0.603);
}
.time-menu {
  position: relative;
  min-width: 320px;
}
.time-ok {
  position: absolute;
  top: 6px;
  right: 320px;
  z-index: 2;
}

.thumb-card {
  position: relative;
  overflow: hidden;
  border-radius: 8px;
}

.thumb-wrapper {
  position: relative;
  width: 100%;
  padding-top: 100%; /* Aspect ratio 1:1 */
  overflow: hidden;
  background: #f5f5f5;
}

.thumb-media {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.thumb-spinner {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.thumb-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  font-size: 10px;
}

.add-file-card:hover {
  border-color: #1976d2 !important;
  background-color: rgba(25, 118, 210, 0.04);
}

.add-file-card:hover .v-icon {
  transform: scale(1.1);
  transition: transform 0.2s;
}
</style>
