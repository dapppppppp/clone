<template>
  <DefaultLayout>
    <div
      class="position-relative d-flex align-center justify-center text-white overflow-hidden"
      style="min-height: 500px"
    >
      <div
        class="position-absolute top-0 left-0 right-0 bottom-0"
        style="background: linear-gradient(135deg, #43a047, #81c784)"
      ></div>
      <v-container class="position-relative text-center py-12 py-md-16 px-4">
        <v-row align="center" justify="center">
          <v-col cols="12" md="8">
            <h1 class="text-h2 text-md-h1 font-weight-bold mb-4">
              Complain Handling Management
            </h1>
            <p class="text-subtitle-1 text-md-h6 font-weight-medium mb-4">
              Sistem Pengelolaan Komplain Warga Kota Wisata Batu
            </p>
            <p
              class="text-body-1 mx-auto"
              style="max-width: 600px; opacity: 0.95"
            >
              Kami siap mendengarkan aspirasi Anda, memverifikasi laporan, dan
              memberikan solusi terbaik untuk Kota Batu yang lebih baik.
            </p>
          </v-col>
        </v-row>
      </v-container>
    </div>

    <v-container
      id="feature-section"
      class="max-width-1218 py-16"
      style="scroll-margin-top: 80px"
    >
      <v-row class="mb-12">
        <v-col cols="12" class="text-center">
          <h2 class="text-h4 font-weight-bold mb-2">
            Mengapa Warga Kota Batu Memilih Platform Ini?
          </h2>
          <p class="text-body-1 text-medium-emphasis">
            Solusi modern untuk menyuarakan aspirasi dan memperbaiki Kota Batu
            bersama-sama
          </p>
        </v-col>
      </v-row>
      <v-row dense class="mb-8">
        <v-col
          cols="12"
          sm="6"
          md="3"
          v-for="(benefit, idx) in features"
          :key="idx"
        >
          <v-card
            class="rounded-lg"
            style="border: 1px solid #e0e0e0; height: 100%"
            elevation="1"
          >
            <v-card-text class="text-center pa-6">
              <div
                class="d-flex align-center justify-center rounded-circle mx-auto mb-4"
                style="width: 60px; height: 60px; background: #e8f5e9"
              >
                <v-icon :size="30" color="primary">{{ benefit.icon }}</v-icon>
              </div>
              <h4
                class="text-body-1 font-weight-bold mb-2"
                style="color: #111827"
              >
                {{ benefit.title }}
              </h4>
              <p class="text-caption" style="color: #374151; line-height: 1.5">
                {{ benefit.desc }}
              </p>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>

    <div
      id="form-section"
      style="scroll-margin-top: 80px"
      class="bg-grey-lighten-5 pt-8 pb-16"
      ref="formSection"
    >
      <v-container class="max-width-1218">
        <v-row class="mb-8">
          <v-col cols="12" class="text-center">
            <h2 class="text-h4 font-weight-bold">
              Formulir Aspirasi Warga Kota Batu
            </h2>
            <p class="text-body-1 text-medium-emphasis mt-2">
              Isi dengan lengkap dan jujur agar kami bisa membantu menyelesaikan
              masalah Anda di Kota Batu
            </p>
          </v-col>
        </v-row>
        <v-row justify="center">
          <v-col cols="12" md="10" lg="9">
            <v-card class="rounded-lg" elevation="1" style="border: 1px solid #e0e0e0; border-top: 6px solid #43a047;">
              
              <v-card-text class="pa-6">
                <v-form ref="formRef" v-model="valid" :lazy-validation="true">
                  <div class="mb-2">
                    <div class="text-body-2 font-weight-bold mb-2">
                      Jenis Komplain
                      <span style="color: #d32f2f; font-weight: bold">*</span>
                    </div>
                    <CustomBaseInput
                      type="autocomplete"
                      v-model="form.jenisKomplainID"
                      :rules="[rules.required]"
                      :items="listJenisKomplain"
                      item-title="nama"
                      item-value="id"
                      label=""
                      placeholder="Pilih jenis komplain yang sesuai"
                      variant="outlined"
                      density="comfortable"
                      :hide-details="false"
                      prepend-inner-icon="mdi-format-list-bulleted"
                    />
                  </div>
                  <div class="mb-6">
                    <div class="text-body-2 font-weight-bold mb-2">
                      Isi Laporan / Deskripsi Masalah
                      <span style="color: #d32f2f; font-weight: bold">*</span>
                    </div>
                    <v-textarea
                      v-model="form.body"
                      :rules="[rules.required]"
                      placeholder="Ceritakan masalah yang Anda alami: Apa yang terjadi? Siapa yang terlibat? Kapan kejadiannya? Di mana lokasinya? Bagaimana kronologinya? Mengapa hal ini penting?"
                      auto-grow
                      rows="6"
                      variant="outlined"
                      density="comfortable"
                      hide-details="auto"
                      color="primary"
                      class="rounded"
                    />
                    <small class="text-medium-emphasis d-block mt-2"
                      >Cerita yang jelas akan membantu Pemerintah Kota Batu
                      menangani masalah Anda lebih cepat
                    </small>
                  </div>
                  <v-row class="mb-6" dense>
                    <v-col cols="12" md="6">
                      <div class="text-body-2 font-weight-bold mb-2">
                        Tanggal Kejadian
                        <span style="color: #d32f2f; font-weight: bold">*</span>
                      </div>
                      <CustomDatePicker
                        v-model="form.date"
                        placeholder="Pilih tanggal kejadian"
                        variant="outlined"
                        density="comfortable"
                        :hide-header="true"
                        :clearable="false"
                        hide-details="auto"
                        class="rounded"
                      />
                    </v-col>
                    <v-col cols="12" md="6">
                      <div class="text-body-2 font-weight-bold mb-2">
                        Waktu Kejadian
                      </div>
                      <v-text-field
                        v-model="form.time"
                        type="text"
                        variant="outlined"
                        density="comfortable"
                        hide-details="auto"
                        class="rounded"
                        prepend-inner-icon="mdi-clock-time-eight-outline"
                        placeholder="HH:MM"
                        :rules="[rules.timeFormat]"
                      />
                    </v-col>
                  </v-row>
                  <div class="mb-6">
                    <div class="text-body-2 font-weight-bold mb-2">
                      Lokasi Kejadian
                      <span style="color: #d32f2f; font-weight: bold">*</span>
                    </div>
                    <v-autocomplete
                      v-model="form.location"
                      :rules="[rules.required]"
                      :items="locationSuggestions"
                      item-title="display_name"
                      item-value="display_name"
                      placeholder="Cari lokasi (contoh: Jalan Sudirman, Kota Batu)"
                      variant="outlined"
                      density="comfortable"
                      prepend-inner-icon="mdi-map-marker-outline"
                      hide-details="auto"
                      color="primary"
                      class="rounded"
                      @update:search="onLocationSearch"
                      @blur="onLocationBlur"
                      @update:modelValue="onLocationSelect"
                    >
                      <template #append-inner>
                        <v-btn
                          :loading="locationLoading"
                          size="small"
                          variant="tonal"
                          color="primary"
                          @click="locateMe(true)"
                          title="Gunakan GPS untuk mendeteksi lokasi secara otomatis"
                        >
                          <v-icon size="18">mdi-crosshairs-gps</v-icon>
                        </v-btn>
                      </template>
                    </v-autocomplete>
                    <small class="text-medium-emphasis d-block mt-2">
                      Ketik minimal 3 karakter untuk mencari lokasi. Pilih dari
                      dropdown atau klik GPS untuk deteksi otomatis.
                    </small>
                  </div>
                  <div class="mb-2">
                    <div class="text-body-2 font-weight-bold mb-4">
                      Pengaturan Laporan
                    </div>
                    <v-row class="ml-1" dense>
                      <v-col cols="12" sm="6">
                        <v-checkbox
                          v-model="form.anonim"
                          label="Lapor secara Anonim"
                          hide-details="auto"
                          density="comfortable"
                          class="mb-2"
                        >
                        </v-checkbox>
                      </v-col>
                      <v-col cols="12" sm="6">
                        <v-checkbox
                          v-model="form.rahasia"
                          label="Laporan Bersifat Rahasia"
                          hide-details="auto"
                          density="comfortable"
                        >
                        </v-checkbox>
                      </v-col>
                    </v-row>
                  </div>

                  <div class="mb-6">
                    <div class="text-body-2 font-weight-bold mb-2">
                      Verifikasi Keamanan
                      <span style="color: #d32f2f; font-weight: bold">*</span>
                    </div>
                    <div
                      v-if="captchaId"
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
                          cursor: pointer;
                        "
                        @click="getNewCaptcha"
                        title="Klik untuk muat ulang"
                      />
                      <v-btn
                        icon="mdi-reload"
                        variant="tonal"
                        size="small"
                        @click="getNewCaptcha"
                        title="Muat ulang gambar"
                        :disabled="submitting"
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
                      Memuat Verifikasi...
                    </div>
                    <CustomBaseInput
                      type="input"
                      v-model="captchaSolution"
                      placeholder="Masukkan kode di atas"
                      variant="outlined"
                      density="comfortable"
                      hide-details="auto"
                      autocomplete="off"
                      :rules="[rules.required]"
                      prepend-inner-icon="mdi-shield-key-outline"
                    />
                    <v-alert
                      v-if="captchaError"
                      type="error"
                      density="compact"
                      variant="tonal"
                      class="mt-2"
                    >
                      {{ captchaError }}
                    </v-alert>
                  </div>
                  <div>
                    <div class="text-body-2 font-weight-bold mb-4">
                      Unggah Bukti Pendukung (Opsional)
                    </div>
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
                            <v-icon
                              :size="iconSize"
                              color="primary"
                              class="mb-2"
                            >
                              mdi-plus-circle-outline
                            </v-icon>
                            <div class="text-body-2 text-center mb-1">
                              Seret & lepaskan file atau klik untuk memilih
                            </div>
                            <div
                              class="text-caption text-center text-medium-emphasis"
                            >
                              JPG, JPEG, PNG, WEBP • Maks. 5MB per file
                            </div>
                          </v-card-text>
                        </v-card>
                        <input
                          ref="fileInputRef"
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
                  </div>
                </v-form>
              </v-card-text>
              <v-divider></v-divider>
              <v-card-actions class="mt-4 bg-grey-lighten-5">
                <v-spacer></v-spacer>
                <v-btn
                  class="px-4"
                   :loading="submitting"
                  color="primary"
                  @click="onSubmit"
                  variant="flat"
                  prepend-icon="mdi-send"
                >
                  Kirim Laporan
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </div>

    <div class="position-relative text-white overflow-hidden" style="padding: 50px 0;">
      <div
        class="position-absolute top-0 left-0 right-0 bottom-0"
        style="background: linear-gradient(135deg, #43a047, #81c784)"
      ></div>

      <div 
        class="position-absolute top-0 left-0 right-0 bottom-0"
        style="background-image: radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px); background-size: 20px 20px; opacity: 0.3;"
      ></div>

      <v-container class="position-relative max-width-1218 text-center">
        <div class="text-uppercase text-subtitle-1 font-weight-bold mb-2 opacity-90" style="letter-spacing: 2px;">
          JUMLAH LAPORAN SEKARANG
        </div>
        
        <div class="text-white font-weight-black" style="font-size: 4rem; line-height: 1;">
          {{ totalReports }}
        </div>
      </v-container>
    </div>

    <v-container id="instansi-section" class="max-width-1218 pt-16">
      <v-row class="mb-8">
        <v-col cols="12" class="text-center">
          <h2 class="text-h4 font-weight-bold mb-2">
            Instansi Terhubung
          </h2>
          <p class="text-body-1 text-medium-emphasis">
            Kami bekerja sama dengan berbagai dinas untuk menindaklanjuti aspirasi Anda
          </p>
        </v-col>
      </v-row>

      <v-row>
        <v-col 
          v-for="(instansi, idx) in visibleInstansi" 
          :key="idx" 
          cols="12" 
          sm="6" 
          md="4" 
          lg="3"
        >
           <div 
             class="pa-5 h-100 rounded-lg d-flex flex-column justify-space-between" 
             style="background-color: #f8f9fa; border: 1px solid #e0e0e0; transition: 0.2s;"
           >
             <div>
               <div class="text-body-1 font-weight-bold text-high-emphasis mb-2" style="line-height: 1.4;">
                 {{ instansi.nama }}
               </div>
             </div>
             
             <div class="mt-4 pt-4" style="border-top: 1px solid #eeeeee;">
               <div class="d-flex align-end justify-space-between">
                 <span class="text-caption text-medium-emphasis text-uppercase font-weight-medium">
                   Total Laporan
                 </span>
                 <span class="text-h4 font-weight-bold text-primary" style="line-height: 1;">
                   {{ instansi.totalLaporan || 0 }}
                 </span>
               </div>
             </div>
           </div>
        </v-col>
        
        <v-col v-if="listInstansi.length === 0" cols="12" class="text-center text-medium-emphasis py-8">
           <v-progress-circular v-if="loadingInstansi" indeterminate color="primary"></v-progress-circular>
           <span v-else>Tidak ada data instansi yang ditampilkan.</span>
        </v-col>
      </v-row>

      <v-row v-if="listInstansi.length > 4" justify="center" class="mt-6">
        <v-col cols="auto">
          <v-btn 
            variant="text" 
            color="primary" 
            @click="showAllInstansi = !showAllInstansi"
            :append-icon="showAllInstansi ? 'mdi-chevron-up' : 'mdi-chevron-down'"
          >
            {{ showAllInstansi ? 'Lihat Lebih Sedikit' : 'Lihat Selengkapnya' }}
          </v-btn>
        </v-col>
      </v-row>
    </v-container>

    <div style="background-color: #f9fafb;" class="py-16">
      <v-container id="review-section" class="max-width-1218">
        <v-row class="mb-6">
            <v-col cols="12" class="text-center">
                <h2 class="text-h4 font-weight-bold mb-2" style="color: #2e7d32;">
                    Indeks Kepuasan Masyarakat
                </h2>
                <p class="text-body-1 text-medium-emphasis">
                    Transparansi penilaian warga terhadap layanan kami
                </p>
            </v-col>
        </v-row>
        
        <v-row justify="center">
            <v-col cols="12" md="10" lg="8">
                <v-card class="rounded-xl pa-6 pa-md-8" elevation="2" border>
                    <v-row align="center">
                        <v-col cols="12" sm="5" class="text-center border-e-sm">
                            <div class="text-h1 font-weight-black text-green-darken-2" style="line-height: 1;">
                                {{ ratingStats.averageRating }}
                            </div>
                            <div class="d-flex justify-center my-3">
                                <v-rating
                                    :model-value="Number(ratingStats.averageRating.replace(',', '.'))"
                                    color="amber-darken-1"
                                    active-color="amber-darken-1"
                                    half-increments
                                    readonly
                                    size="small"
                                ></v-rating>
                            </div>
                            <div class="text-body-2 text-medium-emphasis">
                                Berdasarkan <b>{{ ratingStats.totalReviews }}</b> ulasan
                            </div>
                        </v-col>

                        <v-col cols="12" sm="7" class="pl-sm-8 pt-6 pt-sm-0">
                            <div v-for="item in ratingBreakdown" :key="item.star" class="d-flex align-center mb-2">
                                <div class="d-flex align-center mr-3" style="width: 20px;">
                                    <span class="text-caption font-weight-bold">{{ item.star }}</span>
                                    <v-icon size="x-small" class="ml-1" color="grey-lighten-1">mdi-star</v-icon>
                                </div>
                                
                                <v-progress-linear
                                    :model-value="item.count"
                                    :max="maxReviewCount" 
                                    color="#0d1b2a"
                                    bg-color="#e0e0e0"
                                    bg-opacity="1"
                                    rounded
                                    height="12"
                                    class="flex-grow-1"
                                ></v-progress-linear>

                                <div class="ml-3 text-caption font-weight-medium text-medium-emphasis" style="width: 30px; text-align: right;">
                                    {{ item.count }}
                                </div>
                            </div>
                        </v-col>
                    </v-row>
                </v-card>
            </v-col>
        </v-row>
      </v-container>
    </div>
    <v-container id="faq-section" class="max-width-1218 mb-16 mt-8">
      <v-row class="mb-12">
        <v-col cols="12" class="text-center">
          <h2 class="text-h4 font-weight-bold mb-2">
            Pertanyaan Umum dari Warga Kota Batu
          </h2>
          <p class="text-body-1 text-medium-emphasis">
            Jawaban atas pertanyaan yang sering diajukan mengenai sistem
            pengelolaan komplain ini
          </p>
        </v-col>
      </v-row>
      <v-row justify="center">
        <v-col cols="12" md="10" lg="9">
          <v-card class="rounded-lg" elevation="0">
            <v-expansion-panels color="#e8f5e9" variant="popout">
              <v-expansion-panel
                v-for="(item, i) in questionAnswers"
                elevation="1"
                :key="i"
                :text="item.answer"
                :title="item.question"
              ></v-expansion-panel>
            </v-expansion-panels>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </DefaultLayout>
</template>

<script setup lang="ts">
import DefaultLayout from "./Layout.vue";
import { useDisplay } from "vuetify";
import jenisKomplainService from "@/services/jenisKomplain.service";
import sumberKomplainService from "@/services/sumber_komplain.service";
import handlingKomplainService from "@/services/handlingKomplain.service";
import dashboardService from "@/services/dashboard.service"; 
import komplainUlasanService from "@/services/komplainUlasan.service"; 
import { useToast } from "@/composables/useToast";
import Swal from "sweetalert2";

definePageMeta({ layout: "blank" });

import { ref, computed, onMounted, nextTick } from "vue";

const { mdAndUp, xs, sm } = useDisplay(); 

const captchaId = ref<string | null>(null);
const captchaSolution = ref("");
const captchaError = ref<string | null>(null);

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

const totalReports = ref("0"); 
const listInstansi = ref<any[]>([]); 
const loadingInstansi = ref(false);
const showAllInstansi = ref(false);

const ratingStats = ref({
  averageRating: "0,0",
  totalReviews: 0,
  count5Star: 0,
  count4Star: 0,
  count3Star: 0,
  count2Star: 0,
  count1Star: 0,
});

const visibleInstansi = computed(() => {
  if (showAllInstansi.value) {
    return listInstansi.value;
  }
  return listInstansi.value.slice(0, 4);
});

const maxReviewCount = computed(() => {
    const total = Number(ratingStats.value.totalReviews);
    return total > 0 ? total : 1;
});

const ratingBreakdown = computed(() => {
    const stats = ratingStats.value;
    return [
        { star: 5, count: Number(stats.count5Star || 0) },
        { star: 4, count: Number(stats.count4Star || 0) },
        { star: 3, count: Number(stats.count3Star || 0) },
        { star: 2, count: Number(stats.count2Star || 0) },
        { star: 1, count: Number(stats.count1Star || 0) },
    ];
});

const questionAnswers = ref([
  {
    question: "Bagaimana cara mengirim komplain secara anonim?",
    answer:
      "Anda dapat mencentang opsi 'Lapor secara Anonim' pada formulir laporan. Dengan begitu, identitas Anda tidak akan tercatat dalam sistem kami.",
  },
  {
    question: "Apakah laporan saya akan ditindaklanjuti?",
    answer:
      "Ya, setiap laporan yang masuk akan diverifikasi dan ditindaklanjuti oleh tim kami sesuai dengan prosedur yang berlaku.",
  },
  {
    question:
      "Berapa lama waktu yang dibutuhkan untuk menanggapi laporan saya?",
    answer:
      "Kami berkomitmen untuk menanggapi setiap laporan dalam waktu maksimal 3 hari kerja setelah laporan diterima.",
  },
  {
    question: "Bagaimana cara melacak status laporan saya?",
    answer:
      "Setelah mengirim laporan, Anda akan menerima nomor tracking yang dapat digunakan untuk memantau status laporan Anda secara real-time melalui platform kami.",
  },
  {
    question: "Apakah data pribadi saya aman?",
    answer:
      "Kami menjaga kerahasiaan data pribadi Anda dengan standar keamanan yang tinggi. Hanya petugas resmi yang memiliki akses terhadap data tersebut.",
  },
]);

const features = ref([
  {
    icon: "mdi-shield-check-outline",
    title: "Aman & Rahasia Terjaga",
    desc: "Data warga dilindungi ketat, hanya petugas resmi yang bisa mengakses.",
  },
  {
    icon: "mdi-clock-fast",
    title: "Tanggap & Cepat",
    desc: "Setiap laporan dari warga diverifikasi dan ditangani maksimal 3 hari kerja.",
  },
  {
    icon: "mdi-eye-outline",
    title: "Transparan Sepenuhnya",
    desc: "Lacak status laporan Anda real-time dengan nomor tracking.",
  },
  {
    icon: "mdi-check-circle-outline",
    title: "Solusi Nyata",
    desc: "Setiap aspirasi warga mendapat perhatian serius dari Pemerintah Kota Batu.",
  },
]);

const valid = ref(false);
const submitting = ref(false);
const formRef = ref<any>(null);
const formSection = ref<any>(null);
const listJenisKomplain = ref<any[]>([]);
const listSumberKomplain = ref<any[]>([]);
const locationLoading = ref(false);
let autoTried = false;
let forwardTimer: any = null;
let searchTimer: any = null;

const form = ref<any>({
  date: new Date().toLocaleDateString("en-CA"),
  time: new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }),
  anonymous: false,
  secret: false,
  lat: "",
  lng: "",
});

const rules = {
  required: (v: any) => !!v || "Wajib diisi",
  timeFormat: (v: any) =>
    !v ||
    /^([01]?\d|2[0-3]):([0-5]?\d)$/.test(v) ||
    "Format waktu harus HH:MM (24 jam)",
};

const fileInputRef = ref<any>(null);
const listEvidence = ref<EvidenceView[]>([]);
const locationSuggestions = ref<any[]>([]);

function resetForm() {
  formRef.value?.reset();
  listEvidence.value = [];
  locationSuggestions.value = [];
  form.value = {
    date: new Date().toLocaleDateString("en-CA"),
    time: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }),
    anonymous: false,
    secret: false,
    lat: "",
    lng: "",
  };
  getNewCaptcha();
}

onMounted(async () => {
  await nextTick();
  await fetchJenisKomplain();
  await fetchSumberKomplain();
    
  fetchTotalLaporan();
  fetchInstansiTerhubung();
  fetchRatingSummary(); 
    
  autoDetectOnce();
  getNewCaptcha();
});

async function fetchRatingSummary() {
  try {
    const res = await komplainUlasanService().getSummary();
    const data = res.data;
    if (data) {
      const avg = Number(data.averageRating) || 0;
        
      ratingStats.value = {
        averageRating: avg.toFixed(1).replace('.', ','), 
        totalReviews: Number(data.totalReviews) || 0,
        count5Star: Number(data.count5Star) || 0,
        count4Star: Number(data.count4Star) || 0,
        count3Star: Number(data.count3Star) || 0,
        count2Star: Number(data.count2Star) || 0,
        count1Star: Number(data.count1Star) || 0,
      };
    }
  } catch (error) {
    console.error("Gagal mengambil rating:", error);
  }
}

async function fetchTotalLaporan() {
  try {
    const res = await dashboardService().getTotalLaporan();
    const data = res.data;
    if (data && data.total !== undefined) {
      totalReports.value = new Intl.NumberFormat('id-ID').format(data.total);
    }
  } catch (error) {
    console.error("Gagal mengambil total laporan:", error);
  }
}

async function fetchInstansiTerhubung() {
  loadingInstansi.value = true;
  try {
    const res = await dashboardService().getInstansiTerhubung();
    listInstansi.value = res.data || [];
  } catch (error) {
    console.error("Gagal mengambil data instansi:", error);
    listInstansi.value = [];
  } finally {
    loadingInstansi.value = false;
  }
}

async function fetchJenisKomplain() {
  try {
    const res = await jenisKomplainService().retrieveAllKomplain();
    listJenisKomplain.value = res?.data || [];
  } catch {
    listJenisKomplain.value = [];
  }
}

async function fetchSumberKomplain() {
  try {
    const res = await sumberKomplainService().retrieveAllSumber();
    listSumberKomplain.value = res?.data || [];
  } catch {
    listSumberKomplain.value = [];
  }
}

async function getNewCaptcha() {
  captchaError.value = null;
  captchaSolution.value = "";
  captchaId.value = null;
  try {
    const data = await $fetch<{ captcha_id: string }>(`/api/captcha/new`);
    captchaId.value = data.captcha_id;
  } catch (error) {
    console.error("Gagal memuat CAPTCHA:", error);
    captchaError.value = "Gagal memuat CAPTCHA.";
  }
}

const captchaImageUrl = computed(() => {
  if (!captchaId.value) return undefined;
  return `/api/captcha/${captchaId.value}.png`;
});

async function autoDetectOnce() {
  if (autoTried) return;

  autoTried = true;
  const p = await (navigator.permissions?.query?.({
    name: "geolocation" as any,
  }) || Promise.resolve(null));
  if (p && p.state === "denied") {
    return;
  }

  await locateMe(false);
}

const iconSize = computed(() => {
  if (xs.value) return 32;
  if (sm.value) return 40;
  return 48;
});

async function locateMe(manual = false) {
  if (!("geolocation" in navigator)) {
    return;
  }

  locationLoading.value = true;
  try {
    const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      });
    });

    const lat = pos.coords.latitude.toFixed(6);
    const lng = pos.coords.longitude.toFixed(6);

    form.value.lat = String(lat);
    form.value.lng = String(lng);

    await reverseGeocode(lat, lng);
    if (manual) {
      useToast("success", "Lokasi berhasil dideteksi!");
    }
  } catch (error: any) {
    if (manual) {
      if (error.code === 1) {
        useToast(
          "error",
          "Izin geolokasi ditolak. Harap izinkan akses lokasi di browser Anda."
        );
      } else if (error.code === 2) {
        useToast(
          "error",
          "Posisi tidak dapat ditentukan. Periksa koneksi internet atau GPS Anda, atau isi lokasi manual."
        );
      } else if (error.code === 3) {
        useToast("error", "Timeout mendapatkan lokasi. Coba lagi.");
      } else {
        useToast("error", "Gagal mendapatkan lokasi.");
      }
    }
  } finally {
    locationLoading.value = false;
  }
}

async function reverseGeocode(lat: number | string, lng: number | string) {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`;
    const res = await fetch(url, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return;
    const data = await res.json();

    const display = data?.display_name;
    let address = display;
    if (!address && data?.address) {
      const a = data.address;
      address = [
        a.road,
        a.suburb,
        a.city || a.town || a.village,
        a.state,
        a.postcode,
        a.country,
      ]
        .filter(Boolean)
        .join(", ");
    }
    if (address) {
      form.value.location = address;
    }
  } catch {
    if (form.value.location === "") {
      form.value.location = `Koordinat: ${lat}, ${lng}`;
    }
  }
}

function onLocationBlur() {
  const q = (form.value.location || "").trim();
  if (!q) return;
  clearTimeout(forwardTimer);
  forwardTimer = setTimeout(async () => {
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
        q
      )}&limit=1`;
      const res = await fetch(url, {
        headers: { Accept: "application/json" },
      });
      if (!res.ok) return;
      const arr = await res.json();
      if (Array.isArray(arr) && arr.length) {
        const best = arr[0];
        form.value.lat = String(Number(best.lat).toFixed(6));
        form.value.lng = String(Number(best.lon).toFixed(6));
      }
    } catch {
    }
  }, 300);
}

function onLocationSearch(search: string) {
  if (!search || search.length < 3) {
    locationSuggestions.value = [];
    return;
  }
  clearTimeout(searchTimer);
  searchTimer = setTimeout(async () => {
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
        search
      )}&limit=5&countrycodes=id`;
      const res = await fetch(url, {
        headers: { Accept: "application/json" },
      });
      if (!res.ok) return;
      const arr = await res.json();
      locationSuggestions.value = Array.isArray(arr) ? arr : [];
    } catch {
      locationSuggestions.value = [];
    }
  }, 300);
}

function onLocationSelect(selected: any) {
  if (selected && typeof selected === "object") {
    form.value.location = selected.display_name;
    form.value.lat = String(Number(selected.lat).toFixed(6));
    form.value.lng = String(Number(selected.lon).toFixed(6));
  }
}

async function onSubmit() {
  const result = await formRef.value?.validate();
  if (!result?.valid) {
    if (!captchaSolution.value) {
      useToast("error", "Harap isi verifikasi keamanan (CAPTCHA).");
    }
    return;
  }

  submitting.value = true;

  const postBody: any = {
    jenisKomplainID: form.value.jenisKomplainID,
    deskripsiKomplain: form.value.body,
    alamatKomplain: form.value.location,
    longitude: Number.parseFloat(form.value.lng),
    latitude: Number.parseFloat(form.value.lat),
    tanggalKomplain: `${form.value.date} ${form.value.time || "00:00"}`,
    sumberKomplainID: form.value.sumberKomplainID,
    anonim: form.value.anonim,
    rahasia: form.value.rahasia,
    evidence: listEvidence.value
      .filter((x) => x.pathEvidence && !x.error)
      .map((x) => ({
        id: null,
        pathEvidence: x.pathEvidence,
        name: x.name,
      })),
    device: "web",
  };

  postBody.captcha_id = captchaId.value;
  postBody.captcha_solution = captchaSolution.value;

  try {
    const response = await handlingKomplainService().saveAnonymous(postBody);
    const nomorKomplain = response?.data?.nomor || "Tidak tersedia";
    const result = await Swal.fire({
      title: "Berhasil",
      text: "Laporan berhasil dikirim",
      input: "text",
      inputValue: nomorKomplain,
      inputAttributes: {
        readonly: "readonly",
      },
      showCancelButton: true,
      confirmButtonText: "Copy Nomor",
      cancelButtonText: "Tutup",
      icon: "success",
    });
    if (result.isConfirmed) {
      await navigator.clipboard.writeText(nomorKomplain);
      useToast("success", "Nomor laporan berhasil disalin ke clipboard");
    }
    resetForm();
  } catch (err: any) {
    let errorMessage = "Terjadi kesalahan";

    if (err?.data) {
        if (err.data.message) errorMessage = err.data.message;
        else if (err.data.error) errorMessage = err.data.error;
        else if (typeof err.data === 'string') errorMessage = err.data;
    } 
    else if (err?.message) {
        errorMessage = err.message;
    }

    if (errorMessage.toLowerCase().includes("captcha")) {
      useToast("error", "Verifikasi keamanan (CAPTCHA) salah. Coba lagi.");
      getNewCaptcha(); 
    } else {
      await Swal.fire({
        title: "Gagal",
        text: `Terjadi kesalahan saat mengirim laporan: ${errorMessage}`,
        icon: "error",
      });
    }
  } finally {
    submitting.value = false;
  }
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
    const exts = /\.(png|jpe?g)(\?.*)?$/i;

    function scan(v: any) {
      if (typeof v === "string") {
        if (v.startsWith("http") || v.includes("/uploads/") || exts.test(v)) {
          candidates.push(v);
        }
      } else if (Array.isArray(v)) {
        for (const item of v) {
          scan(item);
        }
      } else if (v && typeof v === "object") {
        for (const value of Object.values(v)) {
          scan(value);
        }
      }
    }

    scan(payload);
    path = candidates[0] || "";
  }
  path = path.replace(/\\/g, "/");
  path = path.replace(/^\//, "");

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

    const res = await handlingKomplainService().uploadBuktiEvidence(fd);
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
  if (item.previewUrl?.startsWith("blob:")) {
    URL.revokeObjectURL(item.previewUrl);
  }
  listEvidence.value.splice(index, 1);

  await handlingKomplainService().deleteBuktiEvidence({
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