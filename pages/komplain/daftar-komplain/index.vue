<template>
  <div>
    <SharedUiBreadcrumb
      :title="pages.title"
      :breadcrumbs="breadcrumbs"
    ></SharedUiBreadcrumb>

    <TableListKomplain
      :headers="headers"
      :headersKomplain="headersKomplain"
      :tableData="tableData"
      :listStatusKomplain="listStatusKomplain"
      :listJenisKomplain="listJenisKomplain"
      :listSumberKomplain="listSumberKomplain"
      :loading="isLoading"
      defaultSortBy="createdAt"
      :title="Title"
      searchTitle="Cari . . ."
      permission="DAFTAR_KOMPLAIN"
      @fetchData="loadAll"
      @addItem="addItem"
      @editItem="editItem"
      @deleteItem="deleteItem"
      @tanggapiItem="tanggapiItem"
      @teruskanItem="teruskanItem"
      @detailItem="detailItem"
      @closeKomplainItem="closeKomplainItem"
      @timelineItem="timelineItem"
      @postToLapor="postToLaporItem"
    >
    </TableListKomplain>

    <DialogForm
      :show="dialog"
      :persistent="true"
      :reset="resetDialog"
      formTitle="Tanggapi Komplain"
      :isLoading="isLoadingSave"
      @handleSave="handleSaveTanggapi"
      @handleClose="handleClose"
      maxWidth="800"
    >
      <v-card variant="tonal" color="blue-grey-lighten-5" class="mb-4">
        <v-card-title class="text-subtitle-1 py-2 px-3 bg-blue-grey-lighten-4">
          <v-icon start>mdi-information-outline</v-icon>
          Informasi Komplain
        </v-card-title>
        <v-card-text class="pa-3">
          <v-row dense>
            <v-col cols="12">
              <div class="text-caption text-grey-darken-1 mb-1">
                Jenis Komplain
              </div>
              <div class="text-body-1 font-weight-medium">
                {{ editedItem.namaJenisKomplain || "-" }}
              </div>
            </v-col>

            <v-col cols="12" class="mt-2">
              <div class="text-caption text-grey-darken-1 mb-1">
                Deskripsi Komplain
              </div>
              <div
                class="text-body-2 pa-2 bg-white rounded"
                style="white-space: pre-wrap"
              >
                {{ editedItem.deskripsiKomplain || "-" }}
              </div>
            </v-col>

            <v-col cols="12" class="mt-2">
              <div class="text-caption text-grey-darken-1 mb-1">Pelapor</div>
              <div class="text-body-1">
                <v-chip color="primary" size="small" prepend-icon="mdi-account">
                  {{ editedItem.namaUser || "-" }}
                </v-chip>
              </div>
            </v-col>

            <v-col cols="12" sm="6" class="mt-2">
              <div class="text-caption text-grey-darken-1 mb-1">
                Tanggal Komplain
              </div>
              <div class="text-body-2">
                <v-icon size="small" start>mdi-calendar</v-icon>
                {{ formatTanggal(editedItem.tanggalKomplain) }}
              </div>
            </v-col>

            <v-col cols="12" sm="6" class="mt-2">
              <div class="text-caption text-grey-darken-1 mb-1">Status</div>
              <div class="text-body-2">
                <v-chip
                  :color="(Status as any)[editedItem.namaStatusKomplain]?.color"
                  variant="flat"
                  size="small"
                >
                  {{ (Status as any)[editedItem.namaStatusKomplain]?.name }}
                </v-chip>
              </div>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>
      <v-row dense align="center">
        <v-col cols="12">
          <v-autocomplete
            label="Jenis Komplain"
            v-model="editedItem.jenisKomplainID"
            :items="listJenisKomplain"
            :rules="[(v) => !!v || 'Jenis Komplain wajib dipilih!']"
            item-title="nama"
            item-value="id"
            placeholder="Pilih Jenis Komplain"
            no-data-text="Data Tidak Ditemukan"
            variant="outlined"
            density="compact"
            hide-details="auto"
          />
        </v-col>
      </v-row>
      <v-divider class="my-4" />
      <div>
        <v-label class="mb-2 font-weight-bold text-h6">
          <v-icon start color="primary">mdi-message-reply-text</v-icon>
          Tanggapan Anda
        </v-label>

        <v-alert
          v-if="!editedItem.tanggapan"
          type="info"
          variant="tonal"
          density="compact"
          class="mb-3"
        >
          Berikan tanggapan Anda terhadap komplain ini
        </v-alert>

        <CustomBaseInput
          type="textarea"
          v-model="editedItem.tanggapan"
          label="Tulis Tanggapan"
          placeholder="Masukkan tanggapan Anda terhadap komplain ini..."
          variant="outlined"
          density="comfortable"
          :rows="5"
          auto-grow
          counter
          persistent-placeholder
          hide-details="auto"
        />

        <div class="text-caption text-grey mt-2">
          <v-icon size="small" start>mdi-information</v-icon>
          Tanggapan akan dikirimkan ke pelapor
        </div>
      </div>

      <v-divider class="my-4" />

      <div>
        <v-label class="mb-2 font-weight-medium"
          >Unggah Bukti Pendukung</v-label
        >
        <div
          v-if="listEvidence.length < 5"
          class="drop-zone mb-4"
          @drop.prevent="onDrop"
          @dragover.prevent
        >
          <label class="w-100">
            <input
              type="file"
              multiple
              accept="image/jpeg,image/jpg,image/png,image/webp"
              @change="onFilePickedMultiple"
              style="display: none"
            />
            <v-card
              variant="outlined"
              class="add-file-card pa-4 text-center"
              style="cursor: pointer"
            >
              <v-icon size="48" color="grey" class="mb-2"
                >mdi-cloud-upload</v-icon
              >
              <div class="text-body-1 mb-1">
                Klik untuk upload atau seret file ke sini
              </div>
              <div class="text-caption text-grey">
                Format: JPG, JPEG, PNG, WEBP (Maks. 5MB per file, maks. 5 file)
              </div>
            </v-card>
          </label>
        </div>

        <v-row dense>
          <v-col
            v-for="(item, index) in listEvidence"
            :key="item.tempId"
            cols="6"
            sm="4"
            md="3"
          >
            <v-card variant="outlined" class="thumb-card">
              <div class="thumb-wrapper">
                <v-img
                  :src="previewSrc(item)"
                  @error="onImgError"
                  class="thumb-media"
                  cover
                />
                <v-progress-circular
                  v-if="item.uploading"
                  indeterminate
                  color="primary"
                  size="24"
                  class="thumb-spinner"
                />
                <v-chip
                  v-if="item.error"
                  color="error"
                  size="x-small"
                  variant="flat"
                  class="thumb-badge"
                >
                  Error
                </v-chip>
              </div>
              <v-card-actions class="pa-2">
                <v-spacer />
                <v-btn
                  icon="mdi-delete"
                  size="small"
                  color="error"
                  variant="text"
                  @click="removeRowUpload(item, index)"
                />
              </v-card-actions>
            </v-card>
          </v-col>
        </v-row>
      </div>
    </DialogForm>

    <DialogForm
      :show="dialogTeruskan"
      :persistent="true"
      :reset="resetDialogTeruskan"
      formTitle="Teruskan Komplain"
      :isLoading="isLoadingSaveTeruskan"
      @handleSave="handleSaveTeruskan"
      @handleClose="handleCloseTeruskan"
      width="900"
    >
      <v-card variant="tonal" color="blue-grey-lighten-5" class="mb-4">
        <v-card-title class="text-subtitle-1 py-2 px-3 bg-blue-grey-lighten-4">
          <v-icon start>mdi-information-outline</v-icon>
          Informasi Komplain
        </v-card-title>
        <v-card-text class="pa-3">
          <v-row dense>
            <v-col cols="12">
              <div class="text-caption text-grey-darken-1 mb-1">
                Jenis Komplain
              </div>
              <div class="text-body-1 font-weight-medium">
                {{ editedItem.namaJenisKomplain || "-" }}
              </div>
            </v-col>

            <v-col cols="12" class="mt-2">
              <div class="text-caption text-grey-darken-1 mb-1">
                Deskripsi Komplain
              </div>
              <div
                class="text-body-2 pa-2 bg-white rounded"
                style="white-space: pre-wrap"
              >
                {{ editedItem.deskripsiKomplain || "-" }}
              </div>
            </v-col>

            <v-col cols="12" class="mt-2">
              <div class="text-caption text-grey-darken-1 mb-1">Pelapor</div>
              <div class="text-body-1">
                <v-chip color="primary" size="small" prepend-icon="mdi-account">
                  {{ editedItem.namaUser || "-" }}
                </v-chip>
              </div>
            </v-col>

            <v-col cols="12" sm="6" class="mt-2">
              <div class="text-caption text-grey-darken-1 mb-1">
                Tanggal Komplain
              </div>
              <div class="text-body-2">
                <v-icon size="small" start>mdi-calendar</v-icon>
                {{ formatTanggal(editedItem.tanggalKomplain) }}
              </div>
            </v-col>

            <v-col cols="12" sm="6" class="mt-2">
              <div class="text-caption text-grey-darken-1 mb-1">Status</div>
              <div class="text-body-2">
                <v-chip
                  :color="(Status as any)[editedItem.namaStatusKomplain]?.color"
                  variant="flat"
                  size="small"
                >
                  {{ (Status as any)[editedItem.namaStatusKomplain]?.name }}
                </v-chip>
              </div>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>

      <v-row dense align="center">
        <v-col cols="12">
          <v-autocomplete
            label="Jenis Komplain"
            v-model="editedItem.jenisKomplainID"
            :items="listJenisKomplain"
            :rules="[(v) => !!v || 'Jenis Komplain wajib dipilih!']"
            item-title="nama"
            item-value="id"
            placeholder="Pilih Jenis Komplain"
            no-data-text="Data Tidak Ditemukan"
            variant="outlined"
            density="compact"
            hide-details="auto"
          />
        </v-col>
      </v-row>

      <v-divider class="my-4" />

      <div>
        <v-label class="mb-2 font-weight-bold text-h6">
          <v-icon start color="primary">mdi-message-reply-text</v-icon>
          Catatan Penerusan
        </v-label>

        <v-alert
          v-if="!editedTeruskan.catatan"
          type="info"
          variant="tonal"
          density="compact"
          class="mb-3"
        >
          Berikan catatan Anda terhadap komplain ini
        </v-alert>

        <CustomBaseInput
          type="textarea"
          v-model="editedTeruskan.catatan"
          label="Tulis Catatan"
          placeholder="Masukkan catatan penerusan Anda terhadap komplain ini..."
          variant="outlined"
          density="comfortable"
          :rows="5"
          auto-grow
          counter
          persistent-placeholder
          hide-details="auto"
          class="mb-4"
        />
        <div class="mt-4">
          <div class="d-flex align-center justify-space-between mb-3">
            <v-label class="font-weight-bold text-subtitle-1">
              <v-icon start color="primary">mdi-table-plus</v-icon>
              Detail Penerusan
            </v-label>
            <v-btn
              color="primary"
              size="small"
              prepend-icon="mdi-plus"
              @click="tambahRowTeruskan"
            >
              Tambah Detail
            </v-btn>
          </div>
          <v-row dense class="mb-2 px-2">
            <v-col cols="11" class="text-caption font-weight-bold"
              >Instansi</v-col
            >
            <v-col cols="1" class="text-caption font-weight-bold text-center"
              >Aksi</v-col
            >
          </v-row>
          <div
            v-for="(item, index) in detailTeruskan"
            :key="index"
            class="mb-2"
          >
            <v-row dense align="center">
              <v-col cols="11">
                <v-autocomplete
                  v-model="item.idInstansi"
                  :rules="[(v) => !!v || 'Instansi wajib dipilih!']"
                  :items="getAvailableInstansi(index)"
                  item-title="nama"
                  item-value="id"
                  placeholder="Pilih Instansi"
                  no-data-text="Data Tidak Ditemukan"
                  @update:modelValue="onInstansiChange(index, item.idInstansi)"
                  variant="outlined"
                  density="compact"
                  hide-details="auto"
                />
              </v-col>

              <v-col cols="1" class="text-center">
                <v-btn
                  icon
                  size="small"
                  color="error"
                  variant="text"
                  @click="hapusRowTeruskan(index)"
                  :disabled="detailTeruskan.length === 1"
                >
                  <v-icon>mdi-delete</v-icon>
                </v-btn>
              </v-col>
            </v-row>
          </div>
          <v-alert
            v-if="detailTeruskan.length === 0"
            type="warning"
            variant="tonal"
            density="compact"
            class="mt-2"
          >
            Belum ada detail penerusan. Klik "Tambah Detail" untuk menambahkan.
          </v-alert>
        </div>
        <div class="text-caption text-grey mt-3">
          <v-icon size="small" start>mdi-information</v-icon>
          Komplain akan diteruskan ke pegawai terkait pada instansi yang dipilih
        </div>
      </div>
    </DialogForm>

    <Timeline
      v-model:dialog="dialogTimeline"
      :loading="isLoadingTimeline"
      :items="timelineItems"
      :title="timelineTitle"
      @close="handleCloseTimeline"
    />
  </div>
</template>

<script setup lang="ts">
import Swal from "sweetalert2";
import komplainService from "@/services/handlingKomplain.service";
import statusKomplainService from "@/services/status_komplain.service";
import instansiService from "@/services/instansi.service";
import jenisKomplainService from "@/services/jenisKomplain.service";
import sumberKomplainService from "@/services/sumber_komplain.service";
import pegawaiService from "@/services/pegawai.service";
import komplainHistoryService from "@/services/komplain_history.service";
import dayjs from "dayjs";
import { Status } from "@/constants";
import { find } from "lodash";
import Timeline from "@/components/timeline/Timeline.vue";

definePageMeta({
  layout: "admin",
  middleware: ["auth"],
});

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

const pages = ref({ title: "Komplain" });
const breadcrumbs = ref([
  {
    text: "Dashboard",
    disabled: false,
    to: "/dashboard",
  },
  {
    text: "Komplain",
    disabled: true,
    to: "#",
  },
  {
    text: "Daftar Komplain",
    disabled: true,
    to: "#",
  },
]);
const Title = ref("");
const listInstansi = ref<any[]>([]);
const listStatusKomplain = ref([]);
const listJenisKomplain = ref([]);
const listSumberKomplain = ref([]);

const detailTeruskan = ref<Array<{ idInstansi: string | null }>>([
  {
    idInstansi: null,
  },
]);

const listPegawaiEskalasi = ref([]);
const route = useRoute();
const isLoadingSave: any = ref(false);
const isLoadingSaveEskalasi: any = ref(false);
const isLoadingSaveTeruskan: any = ref(false);
const isLoading: any = ref(false);
const dialog: any = ref(false);
const dialogEskalasi: any = ref(false);
const dialogTeruskan: any = ref(false);
const resetDialog = ref(true);
const resetDialogEskalasi = ref(true);
const resetDialogTeruskan = ref(true);
const tableData: any = ref({
  items: [],
  meta: {
    totalItems: 0,
  },
});
const headers = ref([
  { title: "No", key: "no", width: "5%", align: "center", sortable: false },
  { title: "Nomor", key: "nomor" },
  { title: "Jenis Komplain", key: "namaJenisKomplain" },
  { title: "Komplain", key: "deskripsiKomplain" },
  { title: "Tanggal", key: "tanggalKomplain" },
  { title: "Status", key: "namaStatusKomplain" },
  {
    title: "Aksi",
    key: "actions",
    align: "center",
    width: "10%",
    sortable: false,
  },
]);
const headersKomplain = ref([
  { title: "No", key: "no", width: "5%", align: "center", sortable: false },
  { title: "Nomor", key: "nomor" },
  { title: "Jenis Komplain", key: "namaJenisKomplain" },
  { title: "Komplain", key: "deskripsiKomplain" },
  { title: "Pelapor", key: "namaUser" },
  { title: "Alamat Kejadian", key: "alamatKomplain" },
  { title: "Tanggal", key: "tanggalKomplain" },
  { title: "Status", key: "namaStatusKomplain" },
  {
    title: "Aksi",
    key: "actions",
    align: "center",
    width: "10%",
    sortable: false,
  },
]);
const editedItem: any = ref({});
const editedEskalasi: any = ref({});
const editedTeruskan: any = ref({});
const dataJenisKomplain: any = ref({});
const listEvidence = ref<EvidenceView[]>([]);
var router = useRouter();
const authStore = useAuthStore();
const dataUser = computed(() => authStore.dataUser);

const dialogTimeline = ref(false);
const isLoadingTimeline = ref(false);
const timelineItems = ref<any[]>([]);
const timelineTitle = ref("Timeline Komplain");

const { checkPermission } = usePermission();
onBeforeMount(() => {
  checkPermission("DAFTAR_KOMPLAIN.VIEW");
});

onMounted(async () => {
  if (dataUser.value.role.id === "HA03") {
    Title.value = "Status Tiket";
  } else {
    Title.value = "Daftar Komplain";
  }
  loadAllStatusKomplain();
  loadAllJenisKomplain();
  loadAllSumberKomplain();
  loadAllInstansi();
});

function formatTanggal(tanggal: any) {
  if (!tanggal) return "-";
  const date = new Date(tanggal);
  return date.toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function loadAllStatusKomplain() {
  statusKomplainService()
    .retrieveAll({})
    .then((res: any) => {
      listStatusKomplain.value = res.data;
    });
}

function loadAllInstansi() {
  instansiService()
    .retrieveAll({})
    .then((res: any) => {
      listInstansi.value = res.data;
    });
}

function loadAllJenisKomplain() {
  jenisKomplainService()
    .retrieveAll({})
    .then((res: any) => {
      listJenisKomplain.value = res.data;
    });
}

function loadAllSumberKomplain() {
  sumberKomplainService()
    .retrieveAll({})
    .then((res: any) => {
      listSumberKomplain.value = res.data;
    });
}

async function loadAll() {
  const {
    pageNumber,
    pageSize,
    q,
    sortBy,
    sortType,
    startDate,
    endDate,
    statusKomplainId,
    jenisKomplainId,
    sumberKomplainId,
    instansiId,
  } = route.query;

  const today = dayjs().format("YYYY-MM-DD");
  const startOfMonth = dayjs().startOf("month").format("YYYY-MM-DD");

  isLoading.value = true;

  await komplainService()
    .retrieve({
      q: q,
      pageSize: pageSize ?? 10,
      pageNumber: pageNumber ?? 1,
      sortBy: sortBy ?? "createdAt",
      sortType: sortType ?? "desc",
      startDate: startDate || startOfMonth,
      endDate: endDate || today,
      statusKomplainId: statusKomplainId ?? null,
      jenisKomplainId: jenisKomplainId ?? null,
      sumberKomplainId: sumberKomplainId ?? null,
      instansiId: instansiId ?? null,

      idPegawai: dataUser.value.idPegawai,
    })
    .then((res: any) => {
      isLoading.value = false;
      tableData.value = {
        items: res.data != null ? res.data.items : [],
        meta: res.data.meta,
      };
    });
}

async function tanggapiItem(x: any) {
  resetDialog.value = false;
  await komplainService()
    .retrieveById(x.id)
    .then((res: any) => {
      if (res.data.id) {
        editedItem.value = res.data;
        dialog.value = true;
      }
    });
}

function handleSaveTanggapi() {
  isLoadingSave.value = true;
  editedItem.value.tanggalTanggapan = new Date().toISOString();
  editedItem.value.ditanggapiOleh = dataUser.value.id;

  const evidencePayload = listEvidence.value
    .filter((x) => x.pathEvidence && !x.error)
    .map((x) => ({
      id: x.id,
      pathEvidence: x.pathEvidence!,
      name: x.name,
    }));

  editedItem.value.evidence = evidencePayload;

  komplainService()
    .updateTanggapi(editedItem.value)
    .then((res: any) => {
      handleClose();
      useToast("success", "Berhasil Tanggapi Komplain");
      loadAll();
    })
    .catch((err: any) => {
      isLoadingSave.value = false;
    });
}

function getAvailableInstansi(currentIndex: number) {
  const selectedIds = detailTeruskan.value
    .map((item, idx) => (idx !== currentIndex ? item.idInstansi : null))
    .filter((id) => id !== null);

  return listInstansi.value.filter(
    (instansi: any) => !selectedIds.includes(instansi.id)
  );
}

function onInstansiChange(index: number, idInstansi: any) {
  const row = detailTeruskan.value[index];
}

function tambahRowTeruskan() {
  detailTeruskan.value.push({
    idInstansi: null,
  });
}

function hapusRowTeruskan(index: number) {
  if (detailTeruskan.value.length > 1) {
    detailTeruskan.value.splice(index, 1);
  }
}

function resetDialogTeruskanMulti() {
  detailTeruskan.value = [
    {
      idInstansi: null,
    },
  ];
}

async function teruskanItem(x: any) {
  resetDialogEskalasi.value = false;
  await komplainService()
    .retrieveById(x.id)
    .then((res: any) => {
      if (res.data.id) {
        editedItem.value = res.data;
        dialogTeruskan.value = true;
        loadAllInstansi();
      }
    });
}

async function handleSaveTeruskan() {
  try {
    isLoadingSaveTeruskan.value = true;

    const tanggalSekarang = new Date().toISOString();
    const idKomplain = editedItem.value.id;
    const dataArray = detailTeruskan.value.map((item) => ({
      catatan: editedTeruskan.value.catatan || "-",
      diteruskanKeInstansi: item.idInstansi,
      idKomplain: idKomplain,
      tanggalDiteruskan: tanggalSekarang,
      jenisKomplainID: editedItem.value.jenisKomplainID,
    }));
    const payload = {
      data: dataArray,
    };
    await komplainService().saveTeruskan(payload);

    handleCloseTeruskan();
    resetDialogTeruskanMulti();
    useToast("success", "Berhasil meneruskan komplain ke beberapa instansi");
    loadAll();
  } catch (err) {
    console.error("Error saat meneruskan komplain:", err);
    useToast("error", "Gagal meneruskan komplain");
  } finally {
    isLoadingSaveTeruskan.value = false;
  }
}

function addItem() {
  router.push({
    path: "/komplain/open-tiket",
  });
}

function editItem(x: any) {
  router.push({
    path: "/komplain/daftar-komplain/form",
    query: { id: x.id, mode: "edit", from: "komplain" },
  });
}
function detailItem(x: any) {
  router.push({
    path: "/komplain/daftar-komplain/form",
    query: { id: x.id, mode: "detail", from: "komplain" },
  });
}

async function timelineItem(x: any) {
  dialogTimeline.value = true;
  isLoadingTimeline.value = true;
  timelineItems.value = [];
  timelineTitle.value = `Timeline Komplain #${x.nomor || x.id}`;

  try {
    const res = await komplainHistoryService().getByKomplainId(x.id);
    const historyData = res.data || [];

    const builtTimeline = historyData.map((log: any) => {
      const statusInfo = (Status as any)[log.statusKomplain];
      if (!statusInfo) return null;

      let labelGabungan = statusInfo.name;

      if (log.namaInstansi) {
        if (log.statusKomplain === "DITERUSKAN") {
          labelGabungan = `DITERUSKAN KE ${log.namaInstansi}`;
        } else if (
          log.statusKomplain === "DITANGGAPI" ||
          log.statusKomplain === "CLOSE"      
        ) {

          labelGabungan = `${statusInfo.name} ${log.namaInstansi}`;
        }
      }

      return {
        title: statusInfo.name,
        statusLabel: labelGabungan,
        by: log.createdByName || "Sistem",
        date: log.createdAt,
        notes: log.tanggapan,
        icon: statusInfo.icon,
        color: statusInfo.color,
        textColor: "white",
      };
    });

    timelineItems.value = builtTimeline
      .filter((item: any) => item !== null)
      .sort(
        (a: any, b: any) =>
          new Date(a.date).getTime() - new Date(b.date).getTime()
      );
  } catch (err) {
    console.error("Gagal memuat timeline:", err);
    useToast("error", "Gagal memuat data history timeline");
    timelineItems.value = [];
  } finally {
    isLoadingTimeline.value = false;
  }
}
async function deleteItem(x: any) {
  Swal.fire({
    title: "Hapus Data",
    text: "Apakah Anda yakin menghapus data [" + x.deskripsiKomplain + "] !",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#95a5a6",
    confirmButtonText: "Ya",
    cancelButtonText: "Batal",
    showLoaderOnConfirm: true,
    allowOutsideClick: false,
  }).then((result: any) => {
    if (result.isConfirmed) {
      komplainService()
        .destroy(x.id)
        .then((response) => {
          if (response.data) {
            useToast("success", "Data Berhasil Dihapus");
            loadAll();
          }
        });
    }
  });
}

async function closeKomplainItem(x: any) {
  Swal.fire({
    title: "Close Komplain",
    text: "Apakah Anda yakin ingin menutup komplain ini? Status akan diubah menjadi 'Close'.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#95a5a6",
    confirmButtonText: "Ya, Tutup Komplain",
    cancelButtonText: "Batal",
    showLoaderOnConfirm: true,
    allowOutsideClick: false,
  }).then((result: any) => {
    if (result.isConfirmed) {
      komplainService()
        .updateClose(x)
        .then((response) => {
          if (response.data) {
            useToast("success", "Komplain Berhasil Ditutup");
            loadAll();
          }
        })
        .catch((err: any) => {
          useToast("error", "Gagal menutup komplain");
          console.error(err);
        });
    }
  });
}

async function postToLaporItem(x: any) {
  const confirmResult = await Swal.fire({
    title: "Kirim ke LAPOR",
    text: "Apakah Anda yakin ingin mengirim komplain ini ke LAPOR?",
    icon: "question",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#95a5a6",
    confirmButtonText: "Ya, Kirim",
    cancelButtonText: "Batal",
    allowOutsideClick: false,
  });

  if (confirmResult.isConfirmed) {
    Swal.fire({
      title: "Mohon Tunggu",
      html: `
        <div style="display: flex; flex-direction: column; align-items: center; gap: 16px;">
          <div class="swal2-loading" style="display: flex;">
            <div class="swal2-loader" style="display: flex; border-color: #3085d6 transparent #3085d6 transparent;"></div>
          </div>
          <p style="margin: 0; color: #666;">Proses pelaporan ke LAPOR sedang berlangsung...</p>
        </div>
      `,
      allowOutsideClick: false,
      allowEscapeKey: false,
      showConfirmButton: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    try {
      const response = await komplainService().postToLapor(x.id);
      Swal.close();
      useToast("success", "Komplain berhasil dikirim ke LAPOR");
      loadAll();
    } catch (err: any) {
      console.error("Error saat mengirim ke LAPOR:", err);
      Swal.fire({
        title: "Gagal",
        text: "Gagal mengirim ke LAPOR", 
        icon: "error",
        confirmButtonColor: "#3085d6",
      });
    }
  }
}

function handleClose() {
  isLoadingSave.value = false;
  resetDialog.value = true;
  editedItem.value = {};
  listEvidence.value = [];
  dialog.value = false;
}

function handleCloseTeruskan() {
  isLoadingSaveTeruskan.value = false;
  resetDialogTeruskan.value = true;
  editedTeruskan.value = {};
  dialogTeruskan.value = false;
}

function handleCloseTimeline() {
  dialogTimeline.value = false;
  timelineItems.value = [];
}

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

    const res = await komplainService().uploadBukti(fd);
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

  await komplainService().deleteBukti({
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
  font-size: 10px;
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
  padding-top: 100%;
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
