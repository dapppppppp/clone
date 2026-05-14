<template>
  <v-row justify="space-between">
    <v-col cols="12" md="auto">
      <div>
        <h4 class="text-h4">Dashboard</h4>
        <span class="text-subtitle-1 textSecondary">
          Statistik & Laporan
        </span>
      </div>
    </v-col>
    <v-col cols="12" md="8">
      <v-card class="pa-2" elevation="10">
        <div class="d-flex flex-wrap align-center justify-space-between gap-2 gap-md-2">
          <v-btn-toggle mandatory v-model="selectedPeriod" density="compact">
            <v-btn size="small" value="Yearly">Tahunan</v-btn>
            <v-btn size="small" value="Monthly">Bulanan</v-btn>
            <v-btn size="small" value="Custom">Custom</v-btn>
          </v-btn-toggle>

          <div class="d-flex flex-wrap align-center gap-2 gap-md-2 flex-grow-1">
            <v-select
              v-if="selectedPeriod === 'Yearly'"
              v-model="selectedYear"
              :items="yearOptions"
              label="Pilih Tahun"
              variant="outlined"
              density="compact"
              hide-details
              class="select-field"
            ></v-select>

            <template v-if="selectedPeriod === 'Monthly'">
              <v-select
                v-model="selectedMonth"
                :items="monthOptions"
                label="Pilih Bulan"
                variant="outlined"
                density="compact"
                hide-details
                class="select-field"
              ></v-select>
              <v-select
                v-model="selectedYear"
                :items="yearOptions"
                label="Pilih Tahun"
                variant="outlined"
                density="compact"
                hide-details
                class="select-field"
              ></v-select>
            </template>

            <template v-if="selectedPeriod === 'Custom'">
              <CustomDatePicker
                v-model="startDate"
                label="Tanggal Mulai"
                variant="outlined"
                density="compact"
                :hide-header="true"
                :clearable="true"
                :type="getDatePickerType(selectedPeriod)"
                class="select-field"
                hide-details
              />
              <CustomDatePicker
                v-model="endDate"
                label="Tanggal Selesai"
                variant="outlined"
                density="compact"
                :hide-header="true"
                :clearable="true"
                :color="primaryColor"
                :type="getDatePickerType(selectedPeriod)"
                class="select-field"
                hide-details
              />
            </template>
          </div>
        </div>
      </v-card>
    </v-col>
  </v-row>

  <template v-if="userRole === 'HA05'">
    <v-row>
      <v-col cols="12" md="4">
        <SummaryStatsCard :data="ha05Data.summary" />
      </v-col>
      
      <v-col cols="12" md="8">
        <DashboardPieChart
          title="Status Komplain"
          :series="ha05Data.pieChart.series"
          :labels="ha05Data.pieChart.labels"
          :colors="chartColors.status"
        />
      </v-col>
    </v-row>

    <v-row class="mt-3">
      <v-col cols="12">
        <DashboardLineChart
          title="Statistik Komplain"
          :categories="ha05Data.lineChart.categories"
          :series="ha05Data.lineChart.series"
          :breakdown="ha05Data.lineChart.breakdown"
          :colors="chartColors.trend"
        ></DashboardLineChart>
      </v-col>
    </v-row>
  </template>

  <template v-if="userRole === 'HA04'">
    <v-row>
      <v-col cols="12" md="6">
          <DashboardBarChart 
            title="Response Time"
            :categories="ha04Data.responseChart.categories"
            :series="ha04Data.responseChart.series"
            :horizontal="false"
            :colors="chartColors.response" 
          />
      </v-col>
      <v-col cols="12" md="6">
          <DashboardBarChart 
            title="Jenis Komplain"
            :categories="ha04Data.jenisChart.categories"
            :series="ha04Data.jenisChart.series"
            :horizontal="false"
            :colors="chartColors.jenis"
          />
      </v-col>
    </v-row>

    <v-row class="mt-3">
      <v-col cols="12" md="6">
          <DashboardBarChart 
            title="Sumber Laporan"
            :categories="ha04Data.sumberChart.categories"
            :series="ha04Data.sumberChart.series"
            :horizontal="false"
            :colors="chartColors.sumber"
          />
      </v-col>
      <v-col cols="12" md="6">
          <DashboardPieChart 
            title="Jumlah Laporan per Instansi"
            :labels="ha04Data.pieInstansi.labels"
            :series="ha04Data.pieInstansi.series"
            :colors="chartColors.instansi"
          />
      </v-col>
    </v-row>
  </template>

  <template v-if="userRole === 'HA03'">
    <v-row>
      <v-col cols="12" md="4">
        <DashboardCardBox
          :title="ha03Data.cardResponseTime.title"
          :icon="ha03Data.cardResponseTime.icon"
          :count="ha03Data.cardResponseTime.count"
          unit="Hari"
          :description="`Rata-rata response time dari ${ha03Data.cardResponseTime.instansi}`"
        />
      </v-col>

      <v-col cols="12" md="8">
        <DashboardLineChart
          title="Jumlah Laporan"
          :categories="ha03Data.trendLaporan.categories"
          :series="ha03Data.trendLaporan.series"
          :breakdown="ha03Data.trendLaporan.breakdown"
          :colors="chartColors.trend"
        ></DashboardLineChart>
      </v-col>
    </v-row>

    <v-row class="mt-3">
      <v-col cols="12" md="4">
          <DashboardBarChart 
            title="Sumber Laporan"
            :categories="ha03Data.sumberChart.categories"
            :series="ha03Data.sumberChart.series"
            :horizontal="false"
            :colors="chartColors.sumber" 
          />
      </v-col>

      <v-col cols="12" md="8">
        <DashboardBarChart 
            title="Jenis Komplain"
            :horizontal="false"
            :categories="ha03Data.jenisChart.categories"
            :series="ha03Data.jenisChart.series"
            :colors="chartColors.jenis"
          />
      </v-col>
    </v-row>
  </template>

  <template v-if="userRole === 'HA02'">
    <v-row>
      <v-col cols="12" md="6">
          <DashboardBarChart 
            title="Response Time"
            :horizontal="false"
            :categories="ha02Data.responseChart.categories"
            :series="ha02Data.responseChart.series"
            :colors="chartColors.response" 
          />
      </v-col>
      
      <v-col cols="12" md="6">
          <DashboardPieChart 
            title="Jumlah Laporan per Instansi"
            :labels="ha02Data.pieInstansi.labels"
            :series="ha02Data.pieInstansi.series"
            :colors="chartColors.instansi"
          />
      </v-col>
    </v-row>

    <v-row class="mt-3">
      <v-col cols="12" md="6">
          <DashboardBarChart 
            title="Jenis Komplain"
            :categories="ha02Data.jenisChart.categories"
            :series="ha02Data.jenisChart.series"
            :colors="chartColors.jenis"
          />
      </v-col>
      <v-col cols="12" md="6">
          <DashboardBarChart 
            title="Sumber Laporan"
            :categories="ha02Data.sumberChart.categories"
            :series="ha02Data.sumberChart.series"
            :colors="chartColors.sumber"
          />
      </v-col>
    </v-row>

    <v-row class="mt-3">
      <v-col cols="12">
        <DashboardWordCloud 
          title="Trending Topik Keluhan Masyarakat"
          :words="ha02Data.wordCloud.data"
        />
      </v-col>
    </v-row>
  </template>

  <template v-if="userRole === 'HA01'">
    <v-row>
      <v-col cols="12" md="6">
          <DashboardBarChart 
            title="Response Time"
            :horizontal="false"
            :categories="ha01Data.responseChart.categories"
            :series="ha01Data.responseChart.series"
            :colors="chartColors.response" 
          />
      </v-col>
      
      <v-col cols="12" md="6">
          <DashboardPieChart 
            title="Jumlah Laporan per Instansi"
            :labels="ha01Data.pieInstansi.labels"
            :series="ha01Data.pieInstansi.series"
            :colors="chartColors.instansi"
          />
      </v-col>
    </v-row>

    <v-row class="mt-3">
      <v-col cols="12" md="6">
          <DashboardBarChart 
            title="Jenis Komplain"
            :categories="ha01Data.jenisChart.categories"
            :series="ha01Data.jenisChart.series"
            :colors="chartColors.jenis"
          />
      </v-col>
      <v-col cols="12" md="6">
          <DashboardBarChart 
            title="Sumber Laporan"
            :categories="ha01Data.sumberChart.categories"
            :series="ha01Data.sumberChart.series"
            :colors="chartColors.sumber"
          />
      </v-col>
    </v-row>

    <v-row class="mt-3">
      <v-col cols="12">
        <DashboardWordCloud 
          title="Trending Topik Keluhan Masyarakat"
          :words="ha01Data.wordCloud.data"
        />
      </v-col>
    </v-row>
  </template>

</template>

<script setup lang="ts">
import { ref, watch, reactive, onMounted, computed } from "vue";
import dayjs from "dayjs";
import { getPrimary } from "@/utils/UpdateColors";
import { useAuthStore } from "@/stores/auth";
import dashboardService from "@/services/dashboard.service";

import DashboardLineChart from "@/components/dashboard/DashboardLineChart.vue";
import DashboardCardBox from "@/components/dashboard/CardBox.vue";
import DashboardPieChart from "@/components/dashboard/DashboardPieChart.vue";
import DashboardBarChart from "@/components/dashboard/DashboardBarChart.vue";
import CustomDatePicker from "@/components/custom/DatePicker.vue";
import DashboardWordCloud from "@/components/dashboard/DashboardWordCloud.vue";
import SummaryStatsCard from "@/components/dashboard/SummaryStatsCard.vue";

definePageMeta({
  layout: "admin",
  middleware: ["auth"],
});

const authStore = useAuthStore();
const dataUser = computed(() => authStore.dataUser);
const svc = dashboardService();
const primaryColor = getPrimary;

const generateDynamicColors = (count: number) => {
  if (!count || count === 0) return [];
  const colors = [];
  for (let i = 0; i < count; i++) {
    const hue = Math.floor((360 / count) * i);
    colors.push(`hsl(${hue}, 70%, 55%)`);
  }
  return colors;
};

const chartColors = reactive({
  jenis: [] as string[],
  sumber: [] as string[],
  instansi: [] as string[],
  response: [] as string[],
  trend: ['#43a047'],
  status: ["#ef5350", "#ffa726", "#29b6f6", "#66bb6a"]
});

const userRole = computed(() => {
  const data = dataUser.value;
  if (!data || !data.role) return "HA05"; 

  const code = (data.role.code || "").toUpperCase();
  const name = (data.role.name || "").toUpperCase();

  if (code === "HA05") return "HA05";
  if (code === "HA04") return "HA04";
  if (code === "HA03") return "HA03";
  if (code === "HA02") return "HA02";
  if (code === "HA01") return "HA01";

  if (name === "MASYARAKAT") return "HA05";
  if (name === "PIC COMPLAINT") return "HA04";
  if (name === "PEGAWAI") return "HA03";
  if (name === "WALIKOTA") return "HA02";
  if (name === "SUPERADMIN") return "HA01";

  return "HA05";
});

const currentRoleLabel = computed(() => {
  const map: Record<string, string> = {
    HA05: "Masyarakat",
    HA04: "PIC Complaint",
    HA03: "Pegawai",
    HA02: "Walikota",
    HA01: "Superadmin"
  };
  return map[userRole.value] || "User";
});

const selectedPeriod = ref("Yearly"); 
const startDate = ref<any>(undefined);
const endDate = ref<any>(undefined);
const selectedYear = ref(dayjs().year().toString());
const selectedMonth = ref((dayjs().month() + 1).toString().padStart(2, "0"));

const getDatePickerType = (period: string) => {
  if (period === "Yearly") return "year";
  if (period === "Monthly") return "month";
  return "date";
};

const yearOptions = ref(
  Array.from({ length: 10 }, (_, i) => ({
    value: (dayjs().year() - i).toString(),
    title: (dayjs().year() - i).toString(),
  }))
);

const monthOptions = ref([
  { value: "01", title: "Januari" }, { value: "02", title: "Februari" },
  { value: "03", title: "Maret" }, { value: "04", title: "April" },
  { value: "05", title: "Mei" }, { value: "06", title: "Juni" },
  { value: "07", title: "Juli" }, { value: "08", title: "Agustus" },
  { value: "09", title: "September" }, { value: "10", title: "Oktober" },
  { value: "11", title: "November" }, { value: "12", title: "Desember" },
]);

const setDatesForPeriod = (period: string) => {
  const now = dayjs();
  let start: string | undefined;
  let end: string | undefined;

  if (period === "Yearly") {
      start = `${selectedYear.value}-01-01`;
      end = `${selectedYear.value}-12-31`;
  } else if (period === "Monthly") {
      const date = dayjs(`${selectedYear.value}-${selectedMonth.value}-01`);
      start = date.startOf('month').format("YYYY-MM-DD");
      end = date.endOf('month').format("YYYY-MM-DD");
  } else if (period === "Custom") {
      start = now.startOf('month').format("YYYY-MM-DD");
      end = now.format("YYYY-MM-DD");
  }

  startDate.value = start;
  endDate.value = end;
};

const ha05Data = ref<any>({
  summary: { total: 0, open: 0, diteruskan: 0, ditanggapi: 0, close: 0 },
  lineChart: { categories: [], series: [], breakdown: [] },
  pieChart: { series: [], labels: ["Open", "Diteruskan", "Ditanggapi", "Selesai"] }
});

const ha04Data = ref<any>({
  responseChart: { categories: [], series: [] },
  pieInstansi: { labels: [], series: [] },
  jenisChart: { categories: [], series: [] },
  sumberChart: { categories: [], series: [] } 
});

const ha03Data = ref<any>({
  cardResponseTime: { title: "Response Time", count: 0, icon: "ClockIcon", instansi: "-" },
  trendLaporan: { categories: [], series: [], breakdown: [] },
  jenisChart: { categories: [], series: [] },
  sumberChart: { categories: [], series: [] }
});

const ha02Data = ref<any>({
  responseChart: { categories: [], series: [] },
  pieInstansi: { labels: [], series: [] },
  jenisChart: { categories: [], series: [] },
  sumberChart: { categories: [], series: [] },
  wordCloud: { data: [] }
});

const ha01Data = ref<any>({
  responseChart: { categories: [], series: [] },
  pieInstansi: { labels: [], series: [] },
  jenisChart: { categories: [], series: [] },
  sumberChart: { categories: [], series: [] },
  wordCloud: { data: [] }
});

watch(selectedPeriod, (newPeriod) => setDatesForPeriod(newPeriod));
watch([selectedYear, selectedMonth], () => {
  if (selectedPeriod.value !== "Custom") setDatesForPeriod(selectedPeriod.value);
});
watch([startDate, endDate, userRole], () => {
    if (startDate.value && endDate.value) fetchAllData();
});

const fetchAllData = async () => {
  const params = {
    startDate: startDate.value,
    endDate: endDate.value,
    tahun: selectedYear.value
  };

  if (userRole.value === 'HA05') {
    try {
      const statusRes = await svc.getCountStatusKomplain(params);
      const sData = statusRes.data || { total: 0, open: 0, diteruskan: 0, ditanggapi: 0, close: 0 };
      ha05Data.value.summary = { total: sData.total, open: sData.open, diteruskan: sData.diteruskan, ditanggapi: sData.ditanggapi, close: sData.close };
      ha05Data.value.pieChart.series = [sData.open, sData.diteruskan, sData.ditanggapi, sData.close];
    } catch (err) { console.error(err); }

    try {
      const statsRes = await svc.getStatistikStatusKomplain({ tahun: params.tahun });
      const trendData = statsRes.data || [];
      if (trendData.length > 0) {
        ha05Data.value.lineChart.categories = trendData.map((item: any) => item.month);
        ha05Data.value.lineChart.series = trendData.map((item: any) => item.total);
        ha05Data.value.lineChart.breakdown = trendData;
      } else {
        ha05Data.value.lineChart.categories = [];
        ha05Data.value.lineChart.series = [];
        ha05Data.value.lineChart.breakdown = [];
      }
    } catch (err) { console.error(err); }
  }

  else if (userRole.value === 'HA04') {
    try {
      const respTimeRes = await svc.getResponseTimeTeruskan(params);
      const respData = respTimeRes.data || [];
      ha04Data.value.responseChart.categories = respData.map((item: any) => item.namaInstansi || "Unknown");
      ha04Data.value.responseChart.series = [{ name: "Rata-rata Hari", data: respData.map((item: any) => item.rataHariDiproses || 0) }];
      chartColors.response = generateDynamicColors(respData.length);
    } catch (e) { console.error(e); }

    try {
      const instansiRes = await svc.getCountLaporanInstansi(params);
      const instansiData = instansiRes.data || [];
      ha04Data.value.pieInstansi.labels = instansiData.map((item: any) => item.namaInstansi || "Unknown");
      ha04Data.value.pieInstansi.series = instansiData.map((item: any) => item.jumlahLaporan || 0);
      chartColors.instansi = generateDynamicColors(instansiData.length);
    } catch (e) { console.error(e); }

    try {
      const jenisRes = await svc.getCountJenisLaporan(params);
      const jenisData = jenisRes.data || [];
      ha04Data.value.jenisChart.categories = jenisData.map((item: any) => item.namaJenis || "Unknown");
      ha04Data.value.jenisChart.series = [{ name: "Total", data: jenisData.map((item: any) => item.jumlahLaporan || 0) }];
      chartColors.jenis = generateDynamicColors(jenisData.length);
    } catch (e) { console.error(e); }

    try {
       const sumberRes = await svc.getCountSumberLaporan(params);
       const sumberData = sumberRes.data || [];
       if (sumberData.length > 0) {
          ha04Data.value.sumberChart = {
             categories: sumberData.map((item: any) => item.namaSumber || "Unknown"),
             series: [{ name: "Jumlah", data: sumberData.map((item: any) => item.jumlahLaporan || 0) }]
          };
          chartColors.sumber = generateDynamicColors(sumberData.length);
       } else {
          ha04Data.value.sumberChart = { categories: [], series: [] };
       }
    } catch (e) { console.error(e); }
  }

  else if (userRole.value === 'HA03') {
    const userInstansiName = dataUser.value?.namaInstansi || ""; 
    const ha03Params = { ...params, instansiId: dataUser.value?.idInstansi };

    try {
      const respTimeRes = await svc.getResponseTimeTeruskan(ha03Params);
      let respData = respTimeRes.data || [];
      if (userInstansiName) {
        respData = respData.filter((item: any) => (item.namaInstansi || "").trim().toUpperCase() === userInstansiName.trim().toUpperCase());
      }
      if (respData.length > 0) {
        ha03Data.value.cardResponseTime.count = respData[0].rataHariDiproses || 0;
        ha03Data.value.cardResponseTime.instansi = respData[0].namaInstansi || "-";
      } else {
        ha03Data.value.cardResponseTime.count = 0;
        ha03Data.value.cardResponseTime.instansi = "-";
      }
    } catch (error) { console.error("Err Resp Time:", error); ha03Data.value.cardResponseTime.count = 0; ha03Data.value.cardResponseTime.instansi = "-"; }

    try {
      const trendRes = await svc.getTrendLaporanTeruskan(ha03Params);
      const trendData = trendRes.data || [];
      if (trendData.length > 0) {
        ha03Data.value.trendLaporan.categories = trendData.map((item: any) => item.month);
        ha03Data.value.trendLaporan.series = trendData.map((item: any) => item.total || 0);
        ha03Data.value.trendLaporan.breakdown = trendData;
      } else {
        ha03Data.value.trendLaporan.categories = [];
        ha03Data.value.trendLaporan.series = [];
      }
    } catch (error) { console.error("Err Trend HA03:", error); ha03Data.value.trendLaporan.categories = []; ha03Data.value.trendLaporan.series = []; }

    try {
      const jenisRes = await svc.getCountJenisLaporan(ha03Params);
      const jenisData = jenisRes.data || [];
      if (jenisData.length > 0) {
        ha03Data.value.jenisChart.categories = jenisData.map((item: any) => item.namaJenis || "Unknown");
        ha03Data.value.jenisChart.series = [{ name: "Total", data: jenisData.map((item: any) => item.jumlahLaporan || 0) }];
        chartColors.jenis = generateDynamicColors(jenisData.length);
      } else {
         ha03Data.value.jenisChart.categories = ["No Data"];
         ha03Data.value.jenisChart.series = [{ name: "Total", data: [] }];
      }
    } catch (error) { console.error(error); }

    try {
       const sumberRes = await svc.getCountSumberLaporan(ha03Params);
       const sumberData = sumberRes.data || [];
       if (sumberData.length > 0) {
          ha03Data.value.sumberChart = {
             categories: sumberData.map((item: any) => item.namaSumber || "Unknown"),
             series: [{ name: "Jumlah", data: sumberData.map((item: any) => item.jumlahLaporan || 0) }]
          };
          chartColors.sumber = generateDynamicColors(sumberData.length);
       } else {
          ha03Data.value.sumberChart = { categories: ["No Data"], series: [{ name: "Jumlah", data: [0] }] };
       }
    } catch (error) { console.error("Err Sumber Laporan HA03:", error); ha03Data.value.sumberChart = { categories: [], series: [] }; }
  }
  
  else if (userRole.value === 'HA02') {
    try {
        const respTimeRes = await svc.getResponseTimeTeruskan(params);
        const respData = respTimeRes.data || [];
        ha02Data.value.responseChart.categories = respData.map((item: any) => item.namaInstansi || "Unknown");
        ha02Data.value.responseChart.series = [{ name: "Rata-rata Hari", data: respData.map((item: any) => item.rataHariDiproses || 0) }];
        chartColors.response = generateDynamicColors(respData.length);
    } catch(e) {}

    try {
        const instansiRes = await svc.getCountLaporanInstansi(params);
        const instansiData = instansiRes.data || [];
        ha02Data.value.pieInstansi.labels = instansiData.map((item: any) => item.namaInstansi || "Unknown");
        ha02Data.value.pieInstansi.series = instansiData.map((item: any) => item.jumlahLaporan || 0);
        chartColors.instansi = generateDynamicColors(instansiData.length);
    } catch(e) {}

    try {
        const jenisRes = await svc.getCountJenisLaporan(params);
        const jenisData = jenisRes.data || [];
        ha02Data.value.jenisChart.categories = jenisData.map((item: any) => item.namaJenis || "Unknown");
        ha02Data.value.jenisChart.series = [{ name: "Total", data: jenisData.map((item: any) => item.jumlahLaporan || 0) }];
        chartColors.jenis = generateDynamicColors(jenisData.length);
    } catch(e) {}

    try {
      const cloudRes = await svc.getWordCloud(params);
      const rawData = cloudRes.data || [];
      
      ha02Data.value.wordCloud.data = rawData.map((item: any) => [
        item.jenisKomplain,
        item.weight,
        item.color,
        item.source
      ]);
    } catch (e) { 
    }

    try {
       const sumberRes = await svc.getCountSumberLaporan(params);
       const sumberData = sumberRes.data || [];
       if (sumberData.length > 0) {
          ha02Data.value.sumberChart = {
             categories: sumberData.map((item: any) => item.namaSumber || "Unknown"),
             series: [{ name: "Jumlah", data: sumberData.map((item: any) => item.jumlahLaporan || 0) }]
          };
          chartColors.sumber = generateDynamicColors(sumberData.length);
       } else {
          ha02Data.value.sumberChart = { categories: [], series: [] };
       }
    } catch (e) { console.error(e); }
  }

  else if (userRole.value === 'HA01') {
    try {
        const respTimeRes = await svc.getResponseTimeTeruskan(params);
        const respData = respTimeRes.data || [];
        ha01Data.value.responseChart.categories = respData.map((item: any) => item.namaInstansi || "Unknown");
        ha01Data.value.responseChart.series = [{ name: "Rata-rata Hari", data: respData.map((item: any) => item.rataHariDiproses || 0) }];
        chartColors.response = generateDynamicColors(respData.length);
    } catch(e) { console.error("HA01 RespTime Error", e); }

    try {
        const instansiRes = await svc.getCountLaporanInstansi(params);
        const instansiData = instansiRes.data || [];
        ha01Data.value.pieInstansi.labels = instansiData.map((item: any) => item.namaInstansi || "Unknown");
        ha01Data.value.pieInstansi.series = instansiData.map((item: any) => item.jumlahLaporan || 0);
        chartColors.instansi = generateDynamicColors(instansiData.length);
    } catch(e) { console.error("HA01 Instansi Error", e); }

    try {
        const jenisRes = await svc.getCountJenisLaporan(params);
        const jenisData = jenisRes.data || [];
        ha01Data.value.jenisChart.categories = jenisData.map((item: any) => item.namaJenis || "Unknown");
        ha01Data.value.jenisChart.series = [{ name: "Total", data: jenisData.map((item: any) => item.jumlahLaporan || 0) }];
        chartColors.jenis = generateDynamicColors(jenisData.length);
    } catch(e) { console.error("HA01 Jenis Error", e); }

    try {
      const cloudRes = await svc.getWordCloud(params);
      const rawData = cloudRes.data || [];
      
      ha01Data.value.wordCloud.data = rawData.map((item: any) => [
        item.jenisKomplain,
        item.weight,
        item.color,
        item.source
      ]);
    } catch (e) { 
      console.error("HA01 WordCloud Error", e);
    }

    try {
       const sumberRes = await svc.getCountSumberLaporan(params);
       const sumberData = sumberRes.data || [];
       if (sumberData.length > 0) {
          ha01Data.value.sumberChart = {
             categories: sumberData.map((item: any) => item.namaSumber || "Unknown"),
             series: [{ name: "Jumlah", data: sumberData.map((item: any) => item.jumlahLaporan || 0) }]
          };
          chartColors.sumber = generateDynamicColors(sumberData.length);
       } else {
          ha01Data.value.sumberChart = { categories: [], series: [] };
       }
    } catch (e) { console.error("HA01 Sumber Error", e); }
  }
};

onMounted(() => {
  setDatesForPeriod(selectedPeriod.value);
  if(userRole.value && startDate.value && endDate.value) fetchAllData(); 
});
</script>