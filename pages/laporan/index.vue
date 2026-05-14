<template>
  <v-container fluid>
    <SharedUiBreadcrumb
      :title="pages.title"
      :breadcrumbs="breadcrumbs"
    ></SharedUiBreadcrumb>

    <v-card class="mt-4">
      <div class="d-sm-flex align-center justify-space-between bg-primary">
        <v-card-title class="text-white font-weight">
          Cetak Laporan
        </v-card-title>
        
        <div class="d-flex align-center pr-2">
           </div>
      </div>

      <v-divider></v-divider>

      <v-card-text class="mt-4">
        <v-form ref="formRef" @submit.prevent>
          <v-row>
            <v-col cols="12" :md="form.jenisLaporan === 'teruskan' ? 6 : 12">
              <label class="text-subtitle-2 font-weight-bold mb-1">Jenis Laporan</label>
              <v-autocomplete
                v-model="form.jenisLaporan"
                :items="listJenisLaporan"
                item-title="text"
                item-value="value"
                placeholder="Pilih Jenis Laporan"
                variant="outlined"
                density="compact"
                hide-details="auto"
                class="mt-1"
                clearable
                :rules="[v => !!v || 'Jenis Laporan wajib dipilih']"
              ></v-autocomplete>
            </v-col>

            <v-col cols="12" md="6" v-if="form.jenisLaporan === 'teruskan'">
              <label class="text-subtitle-2 font-weight-bold mb-1">Bagian / Instansi Tujuan</label>
              <v-autocomplete
                v-model="form.instansiId"
                :items="listInstansi"
                item-title="nama"
                item-value="id"
                placeholder="Pilih Instansi (Opsional)"
                variant="outlined"
                density="compact"
                hide-details="auto"
                class="mt-1"
                clearable
              ></v-autocomplete>
            </v-col>
          </v-row>

          <v-divider class="my-4"></v-divider>

          <div class="text-subtitle-1 font-weight-bold mb-3 text-primary">
            <v-icon start size="small">mdi-calendar-clock</v-icon>
            Periode Laporan
          </div>
          
          <v-radio-group v-model="form.periodeMode" column hide-details>
            
            <v-row 
              align="center" 
              no-gutters 
              class="mb-3 transition-swing"
              :class="form.periodeMode === 'bulanan' ? 'active-section' : 'faded-section'"
            >
              <v-col cols="12" md="2">
                <v-radio label="Bulanan :" value="bulanan" color="primary"></v-radio>
              </v-col>
              <v-col cols="12" md="4" class="pr-2">
                <v-select
                  v-model="form.bulan"
                  :items="listBulan"
                  item-title="text"
                  item-value="value"
                  placeholder="Pilih Bulan"
                  variant="outlined"
                  density="compact"
                  hide-details
                  :disabled="form.periodeMode !== 'bulanan'"
                ></v-select>
              </v-col>
              <v-col cols="12" md="1" class="text-center pt-2">
                <span class="font-weight-medium">Tahun</span>
              </v-col>
              <v-col cols="12" md="2">
                <v-text-field
                  v-model="form.tahun"
                  type="number"
                  variant="outlined"
                  density="compact"
                  hide-details
                  :disabled="form.periodeMode !== 'bulanan'"
                ></v-text-field>
              </v-col>
            </v-row>

            <v-row 
              align="center" 
              no-gutters 
              class="mb-3 transition-swing"
              :class="form.periodeMode === 'tahunan' ? 'active-section' : 'faded-section'"
            >
              <v-col cols="12" md="2">
                <v-radio label="Tahunan :" value="tahunan" color="primary"></v-radio>
              </v-col>
              <v-col cols="12" md="4">
                <v-text-field
                  v-model="form.tahunOnly"
                  type="number"
                  placeholder="Masukkan Tahun"
                  variant="outlined"
                  density="compact"
                  hide-details
                  :disabled="form.periodeMode !== 'tahunan'"
                ></v-text-field>
              </v-col>
            </v-row>

            <v-row 
              align="center" 
              no-gutters
              class="transition-swing"
              :class="form.periodeMode === 'pertanggal' ? 'active-section' : 'faded-section'"
            >
              <v-col cols="12" md="2">
                <v-radio label="Per Tanggal :" value="pertanggal" color="primary"></v-radio>
              </v-col>
              <v-col cols="12" md="4" class="pr-2">
                <CustomDatePicker
                  v-model="form.startDateInput"
                  placeholder="Tanggal Mulai"
                  variant="outlined"
                  density="compact"
                  :hide-header="true"
                  :disabled="form.periodeMode !== 'pertanggal'"
                />
              </v-col>
              <v-col cols="12" md="1" class="text-center pt-2">
                <span class="font-weight-medium">s/d</span>
              </v-col>
              <v-col cols="12" md="4">
                <CustomDatePicker
                  v-model="form.endDateInput"
                  placeholder="Tanggal Selesai"
                  variant="outlined"
                  density="compact"
                  :hide-header="true"
                  :disabled="form.periodeMode !== 'pertanggal'"
                />
              </v-col>
            </v-row>

          </v-radio-group>
        </v-form>
      </v-card-text>

      <v-divider></v-divider>

      <v-card-actions class="pa-4 justify-end bg-grey-lighten-5">
        <v-btn
          color="success"
          variant="flat"
          class="text-white mr-2"
          height="40"
          :loading="isLoadingExcel"
          @click="handleProcess('excel')"
        >
          <v-icon left class="mr-2">mdi-file-excel</v-icon>
          EXPORT EXCEL
        </v-btn>
        
        <v-btn
          color="primary"
          variant="flat"
          class="text-white"
          height="40"
          :loading="isLoadingPDF"
          @click="handleProcess('pdf')"
        >
          <v-icon left class="mr-2">mdi-printer</v-icon>
          CETAK PDF
        </v-btn>
      </v-card-actions>
    </v-card>

    <ClientOnly>
      <ReportPdf 
        ref="reportPdfRef"
        :report-items="pdfData"
        :type="form.jenisLaporan"
        :periode="pdfPeriodeString"
        :nama-instansi="pdfNamaInstansi"
      />
    </ClientOnly>

  </v-container>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick, onBeforeMount } from 'vue';
import dayjs from 'dayjs';
import Swal from 'sweetalert2';
import instansiService from "@/services/instansi.service";
import reportService from "@/services/report.service";
import ReportPdf from "@/components/reports/ReportPdf.vue";

definePageMeta({
  layout: "admin",
  middleware: ["auth"],
});

const { checkPermission } = usePermission();

onBeforeMount(() => {
  checkPermission("LAPORAN.VIEW");
});

const pages = ref({ title: "Laporan" });
const breadcrumbs = ref([
  { text: "Dashboard", disabled: false, to: "/dashboard" },
  { text: "Laporan", disabled: true, to: "#" },
]);

const isLoadingExcel = ref(false);
const isLoadingPDF = ref(false);
const listInstansi = ref([]);
const formRef = ref<any>(null);

const reportPdfRef = ref();
const pdfData = ref([]);
const pdfPeriodeString = ref("");
const pdfNamaInstansi = ref(""); 

const form = reactive({
  jenisLaporan: undefined,
  instansiId: undefined,
  periodeMode: 'bulanan', 
  bulan: dayjs().month() + 1, 
  tahun: dayjs().year(),
  tahunOnly: dayjs().year(),
  startDateInput: dayjs().startOf('month').format('YYYY-MM-DD'),
  endDateInput: dayjs().format('YYYY-MM-DD'),
});

const listJenisLaporan = [
  { text: 'Laporan Komplain Masuk', value: 'komplain' }, 
  { text: 'Laporan Komplain Diteruskan', value: 'teruskan' }, 
];

const listBulan = [
  { text: 'Januari', value: 1 }, { text: 'Februari', value: 2 }, { text: 'Maret', value: 3 },
  { text: 'April', value: 4 }, { text: 'Mei', value: 5 }, { text: 'Juni', value: 6 },
  { text: 'Juli', value: 7 }, { text: 'Agustus', value: 8 }, { text: 'September', value: 9 },
  { text: 'Oktober', value: 10 }, { text: 'November', value: 11 }, { text: 'Desember', value: 12 },
];

onMounted(() => {
  loadInstansi();
});

function loadInstansi() {
  instansiService()
    .retrieveAll({})
    .then((res: any) => {
      listInstansi.value = res.data;
    });
}

function calculateDateRange() {
  let startDate = "";
  let endDate = "";

  if (form.periodeMode === 'bulanan') {
    const dateObj = dayjs(`${form.tahun}-${form.bulan}-01`);
    startDate = dateObj.startOf('month').format('YYYY-MM-DD');
    endDate = dateObj.endOf('month').format('YYYY-MM-DD');
  } else if (form.periodeMode === 'tahunan') {
    const dateObj = dayjs(`${form.tahunOnly}-01-01`);
    startDate = dateObj.startOf('year').format('YYYY-MM-DD');
    endDate = dateObj.endOf('year').format('YYYY-MM-DD');
  } else {
    startDate = form.startDateInput;
    endDate = form.endDateInput;
  }
  return { startDate, endDate };
}

async function generateExcel(data: any[], type: string, startDate: string, endDate: string, namaInstansi: string = '') {
  const ExcelJS = (await import('exceljs')).default;

  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Laporan');

  worksheet.mergeCells('A1:H1');
  const titleCell = worksheet.getCell('A1');
  titleCell.value = 'LAPORAN PENGADUAN MASYARAKAT';
  titleCell.font = { size: 14, bold: true };
  titleCell.alignment = { vertical: 'middle', horizontal: 'center' };

  worksheet.mergeCells('A2:H2');
  const subtitleCell = worksheet.getCell('A2');
  const jenisText = type === 'komplain' ? 'Komplain Masuk' : 'Komplain Diteruskan';
  const periodeText = `${dayjs(startDate).format('DD/MM/YYYY')} - ${dayjs(endDate).format('DD/MM/YYYY')}`;
  
  let subtitleFullText = `Jenis: ${jenisText}`;
  if (type === 'teruskan' && namaInstansi) {
    subtitleFullText += ` | Instansi: ${namaInstansi}`;
  }
  subtitleFullText += ` | Periode: ${periodeText}`;
  
  subtitleCell.value = subtitleFullText;
  subtitleCell.font = { size: 11, italic: true };
  subtitleCell.alignment = { vertical: 'middle', horizontal: 'center' };

  worksheet.addRow([]); 

  let columns = [];
  if (type === 'komplain') {
    columns = [
      { header: 'No', key: 'no', width: 5 },
      { header: 'No. Tiket', key: 'nomorTiket', width: 15 },
      { header: 'Waktu Lapor', key: 'waktuLaporan', width: 20 },
      { header: 'Kategori', key: 'kategori', width: 20 },
      { header: 'Isi Laporan', key: 'isiLaporan', width: 40 },
      { header: 'Lokasi', key: 'lokasi', width: 30 },
      { header: 'Status', key: 'status', width: 15 },
      { header: 'Tanggapan Petugas', key: 'tanggapanPetugas', width: 30 },
    ];
  } else {
    columns = [
      { header: 'No', key: 'no', width: 5 },
      { header: 'No. Tiket', key: 'nomorTiket', width: 15 },
      { header: 'Waktu Lapor', key: 'waktuLaporan', width: 20 },
      { header: 'Diteruskan', key: 'waktuDiteruskan', width: 20 },
      { header: 'Instansi Tujuan', key: 'instansiTujuan', width: 25 },
      { header: 'Status', key: 'statusTiket', width: 15 },
      { header: 'Isi Laporan', key: 'isiLaporan', width: 40 },
      { header: 'Tanggapan Instansi', key: 'tanggapanInstansi', width: 30 },
    ];
  }

  worksheet.getRow(4).values = columns.map(col => col.header);
  worksheet.columns = columns; 

  data.forEach((item, index) => {
    const rowValues = type === 'komplain' 
      ? {
          no: index + 1,
          nomorTiket: item.nomorTiket,
          waktuLaporan: item.waktuLaporan,
          kategori: item.kategori,
          isiLaporan: item.isiLaporan,
          lokasi: item.lokasi,
          status: item.status,
          tanggapanPetugas: item.tanggapanPetugas
        }
      : {
          no: index + 1,
          nomorTiket: item.nomorTiket,
          waktuLaporan: item.waktuLaporan,
          waktuDiteruskan: item.waktuDiteruskan,
          instansiTujuan: item.instansiTujuan,
          statusTiket: item.statusTiket,
          isiLaporan: item.isiLaporan,
          tanggapanInstansi: item.tanggapanInstansi
        };
    worksheet.addRow(rowValues);
  });

  const headerRow = worksheet.getRow(4);
  headerRow.eachCell((cell) => {
    cell.font = { bold: true, color: { argb: 'FFFFFF' } };
    cell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: '03A9F4' }
    };
    cell.alignment = { vertical: 'middle', horizontal: 'center' };
    cell.border = {
      top: { style: 'thin' },
      left: { style: 'thin' },
      bottom: { style: 'thin' },
      right: { style: 'thin' }
    };
  });

  worksheet.eachRow((row, rowNumber) => {
    if (rowNumber > 4) { 
      row.eachCell((cell, colNumber) => {
        cell.border = {
          top: { style: 'thin' },
          left: { style: 'thin' },
          bottom: { style: 'thin' },
          right: { style: 'thin' }
        };
        cell.alignment = { vertical: 'top', wrapText: true };
        
        if ([1, 2, 3, 4].includes(colNumber)) {
            cell.alignment = { vertical: 'top', horizontal: 'center', wrapText: true };
        }
      });
    }
  });

  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  const url = window.URL.createObjectURL(blob);
  
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `Laporan_${type}_${dayjs().format('YYYYMMDD_HHmm')}.xlsx`;
  anchor.click();
  window.URL.revokeObjectURL(url);
}

async function handleProcess(actionType: 'excel' | 'pdf') {
  const { valid } = await formRef.value.validate();
  if (!valid) return;

  if (actionType === 'excel') isLoadingExcel.value = true;
  else isLoadingPDF.value = true;

  try {
    const { startDate, endDate } = calculateDateRange();
    const params: any = { startDate, endDate };

    if (form.jenisLaporan === 'teruskan' && form.instansiId) {
      params.instansiId = form.instansiId;
    }

    let responseData = [];
    let res: any = null;
    
    if (form.jenisLaporan === 'komplain') {
      res = await reportService().getReportKomplain(params);
    } else if (form.jenisLaporan === 'teruskan') {
      res = await reportService().getReportKomplainTeruskan(params);
    }

    if (res && res.data) {
        responseData = Array.isArray(res.data) ? res.data : (res.data.data || []);
    }

    if (!responseData || responseData.length === 0) {
        Swal.fire({
            icon: 'info',
            title: 'Data Kosong',
            text: 'Tidak ada data laporan pada periode yang dipilih.',
        });
        return;
    }

    let namaInstansiText = "";
    if (form.jenisLaporan === 'teruskan' && form.instansiId) {
      const selectedInstansi: any = listInstansi.value.find((i: any) => i.id === form.instansiId);
      if (selectedInstansi) {
        namaInstansiText = selectedInstansi.nama;
      }
    }

    if (actionType === 'excel') {
      await generateExcel(responseData, form.jenisLaporan ?? '', startDate, endDate, namaInstansiText);
      
      Swal.fire({
        icon: 'success',
        title: 'Berhasil',
        text: 'Laporan Excel berhasil diunduh.',
        timer: 1500,
        showConfirmButton: false
      });

    } else if (actionType === 'pdf') {
      pdfData.value = responseData;
      pdfPeriodeString.value = `${dayjs(startDate).format('DD MMM YYYY')} - ${dayjs(endDate).format('DD MMM YYYY')}`;
      
      pdfNamaInstansi.value = namaInstansiText;

      await nextTick();

      if (reportPdfRef.value) {
        reportPdfRef.value.generateReport();
        Swal.fire({
          icon: 'success',
          title: 'Berhasil',
          text: 'PDF sedang digenerate...',
          timer: 1500,
          showConfirmButton: false
        });
      }
    }

  } catch (error) {
    console.error(error);
    Swal.fire({
      icon: 'error',
      title: 'Gagal',
      text: 'Terjadi kesalahan saat mengambil data laporan.',
    });
  } finally {
    isLoadingExcel.value = false;
    isLoadingPDF.value = false;
  }
}
</script>

<style scoped>
.active-section {
  opacity: 1;
  transform: scale(1);
}

.faded-section {
  opacity: 0.4;
}

.transition-swing {
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.5, 1);
}
</style>