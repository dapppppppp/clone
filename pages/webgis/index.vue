<template>
  <v-container fluid>
    <v-card outlined>
      <v-toolbar
        class="d-sm-flex align-center justify-space-between bg-primary"
        flat
        density="compact"
      >
        <v-toolbar-title class="subheading">
          <v-icon class="mr-2">mdi-map-search</v-icon>
          Monitoring WebGIS
        </v-toolbar-title>
        <v-spacer />
      </v-toolbar>
      <v-divider />

      <v-card-text>
        <v-row dense>
          <v-col cols="12" md="4">
            <CustomDatePicker
              v-model="filters.startDate"
              label="Tanggal Mulai"
              placeholder="Pilih tanggal mulai"
              variant="outlined"
              density="compact"
              :hide-header="true"
              :clearable="true"
              hide-details="auto"
            />
          </v-col>

          <v-col cols="12" md="4">
            <CustomDatePicker
              v-model="filters.endDate"
              label="Tanggal Akhir"
              placeholder="Pilih tanggal akhir"
              variant="outlined"
              density="compact"
              :hide-header="true"
              :clearable="true"
              hide-details="auto"
            />
          </v-col>

          <v-col cols="12" md="4">
            <v-select
              v-model="filters.status"
              :items="statusItems"
              item-title="title"
              item-value="value"
              label="Status"
              density="compact"
              variant="outlined"
              hide-details="auto"
            />
          </v-col>
        </v-row>
      </v-card-text>
      <v-divider />

      <v-card-text>
        <ClientOnly>
          <LMap
            v-if="mapReady"
            ref="lmap"
            :center="mapConfig.center"
            :zoom="mapConfig.zoom"
            style="height: 70vh; z-index: 0"
            :options="mapConfig.options"
          >
            <LControlLayers position="topright" />

            <LControl position="bottomright">
              <v-card
                class="pa-2"
                outlined
                elevation="2"
                style="min-width: 150px"
              >
                <div class="font-weight-bold mb-1">Status</div>
                <v-divider />
                <div
                  v-for="item in legendItems"
                  :key="item.status"
                  class="d-flex align-center my-1"
                  @click="filterByLegend(item)"
                  :style="{
                    cursor: 'pointer',
                    opacity: item.visible ? 1 : 0.5,
                  }"
                >
                  <div
                    :style="{
                      backgroundColor: item.color,
                      width: '18px',
                      height: '18px',
                      border: '1px solid #777',
                      marginRight: '8px',
                      borderRadius: '3px',
                    }"
                  ></div>
                  <span>{{ item.status }}</span>
                </div>
              </v-card>
            </LControl>

            <LTileLayer
              v-for="(layer, index) in tileLayers"
              :key="layer.name"
              :url="layer.url"
              :attribution="layer.attribution"
              :name="layer.name"
              :visible="index === 0"
              layer-type="base"
            />

            <LLayerGroup
              name="Lokasi Komplain"
              layer-type="overlay"
              :visible="true"
            >
              <LMarker
                v-for="loc in filteredLocations"
                :key="loc.id"
                :lat-lng="[loc.lat, loc.lng]"
                :icon="getMarkerIcon(loc.status)"
              >
                <LPopup>
                  <div class="pa-1" style="min-width: 250px">
                    <strong>{{ loc.name }}</strong>
                    <v-divider class="my-1"></v-divider>

                    <div class="mb-1">
                      <strong>Alamat:</strong><br />
                      <span>{{ loc.address }}</span>
                    </div>

                    <strong>Status:</strong> {{ loc.status }}<br />
                    <strong>Tanggal:</strong> {{ loc.date }}

                    <div 
                      v-if="loc.status === 'DITANGGAPI'" 
                      class="mt-2 pa-2 bg-blue-lighten-5 rounded border border-blue-lighten-4"
                    >
                      <div class="text-caption font-weight-bold text-blue-darken-2">
                        Tanggapan:
                      </div>
                      <div class="text-caption font-italic mb-1">
                        "{{ loc.tanggapan || '-' }}"
                      </div>
                      <div class="text-caption text-right text-grey-darken-1">
                        Oleh: {{ loc.namaDitanggapi || 'Petugas' }}
                      </div>
                    </div>

                    <div 
                      v-if="loc.status === 'DITERUSKAN'" 
                      class="mt-2 pa-2 bg-orange-lighten-5 rounded border border-orange-lighten-4"
                    >
                      <div class="text-caption font-weight-bold text-orange-darken-3">
                        Diteruskan Ke:
                      </div>
                      <div class="text-caption">
                        {{ loc.handlingTeruskan || 'Instansi Terkait' }}
                      </div>
                    </div>
                    </div>
                </LPopup>
              </LMarker>
            </LLayerGroup>
          </LMap>

          <div
            v-else
            style="
              height: 70vh;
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
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick, watch, computed } from "vue";
import handlingKomplainService from "@/services/handlingKomplain.service";
import statusKomplainService from "@/services/status_komplain.service";
import { Status } from "@/constants";
import dayjs from "dayjs";

import {
  LMap,
  LTileLayer,
  LMarker,
  LPopup,
  LControlLayers,
  LLayerGroup,
  LControl,
} from "@vue-leaflet/vue-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const isMounted = ref(false);

const filters = reactive({
  startDate: undefined as string | undefined,
  endDate: undefined as string | undefined,
  status: "Semua",
});

const statusItems = ref<{ title: string; value: any }[]>([
  { title: "Semua", value: "Semua" },
]);

const isLoading = ref(false);
const mapReady = ref(false);
const lmap = ref<any>(null);

const tileLayers = ref([
  {
    name: "Street Map",
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  },
  {
    name: "Satelit (Esri)",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution:
      "Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community",
  },
  {
    name: "Topografi",
    url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
    attribution:
      'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, <a href="http://viewfinderpanramas.org">SRTM</a> | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC-BY-SA</a>)',
  },
]);

interface MapConfig {
  center: [number, number];
  zoom: number;
  options: { zoomControl: boolean };
}

const mapConfig = reactive<MapConfig>({
  center: [-2.5489, 118.0149],
  zoom: 5,
  options: {
    zoomControl: true,
  },
});

interface LocationMarker {
  id: string;
  lat: number;
  lng: number;
  name: string;
  status: string;
  date: string;
  address: string;
  tanggapan?: string;
  namaDitanggapi?: string;
  handlingTeruskan?: any;
}

const locations = ref<LocationMarker[]>([]);

function getStatusColor(statusName: string): string {
  if (!statusName) return "#9E9E9E";
  
  const key = statusName.toUpperCase(); 
  const statusObj = (Status as any)[key];
  
  return statusObj?.color || "#9E9E9E"; 
}

interface LegendItem {
  status: string;
  color: string;
  visible: boolean;
}
const legendItems = ref<LegendItem[]>([]);

const filteredLocations = computed(() => {
  const visibleStatuses = new Set(
    legendItems.value
      .filter((item) => item.visible)
      .map((item) => item.status) 
  );

  return locations.value.filter((loc) => {
    return visibleStatuses.has(loc.status);
  });
});

function filterByLegend(clickedItem: LegendItem) {
  const isOnlyOneVisible =
    clickedItem.visible &&
    legendItems.value.filter((i) => i.visible).length === 1;

  if (isOnlyOneVisible) {
    filters.status = "Semua";
  } else {
    const matchingStatusItem = statusItems.value.find(
      (item) => item.title === clickedItem.status
    );

    if (matchingStatusItem) {
      filters.status = matchingStatusItem.value;
    } else {
      filters.status = "Semua";
    }
  }
}

const svgIconTemplate = (color: string) =>
  `
  <svg xmlns="http://www.w3.org/2000/svg" width="30" height="42" viewBox="0 0 30 42" fill="none">
    <path fill="${color}" stroke="#FFFFFF" stroke-width="2" 
          d="M15 0C6.716 0 0 6.716 0 15c0 8.284 15 27 15 27s15-18.716 15-27C30 6.716 23.284 0 15 0Z"/>
    <circle cx="15" cy="15" r="6" fill="#FFFFFF"/>
  </svg>
`.trim();

const iconCache = new Map<string, L.Icon>();

function getMarkerIcon(status: string): L.Icon {
  const statusKey = status || "DEFAULT";

  if (iconCache.has(statusKey)) {
    return iconCache.get(statusKey)!;
  }

  const color = getStatusColor(statusKey);

  const iconUrl = `data:image/svg+xml;base64,${btoa(svgIconTemplate(color))}`;

  const icon = L.icon({
    iconUrl: iconUrl,
    iconSize: [30, 42],
    iconAnchor: [15, 42],
    popupAnchor: [0, -42],
    shadowUrl: markerShadow,
    shadowSize: [41, 41],
    shadowAnchor: [15, 41],
  });

  iconCache.set(statusKey, icon);
  return icon;
}

async function loadStatusKomplain() {
  try {
    const res = await statusKomplainService().retrieveAll({});

    if (res.data) {
      const masterStatus = res.data.map((item: any) => ({
        title: item.nama,
        value: item.id,
      }));

      statusItems.value = [
        { title: "Semua", value: "Semua" },
        ...masterStatus,
      ];

      legendItems.value = masterStatus.map((item: any) => {
        return {
          status: item.title,
          color: getStatusColor(item.title), 
          visible: true,
        };
      });
    }
  } catch (err) {
    console.error("Gagal memuat status komplain:", err);
  }
}

async function fetchData() {
  if (!mapReady.value) return;

  isLoading.value = true;

const params: any = {};

if (filters.startDate) params.startDate = filters.startDate;

if (filters.endDate) {

  params.endDate = dayjs(filters.endDate).endOf('day').format('YYYY-MM-DD HH:mm:ss');
  
}

if (filters.status && filters.status !== "Semua") {
  params.statusKomplainId = filters.status;
}

  try {
    const res = await handlingKomplainService().retrieveAll(params);

    if (res && res.data) {
      const responseData = res.data.data || res.data;

      locations.value = responseData
        .filter(
          (item: any) =>
            item.latitude !== null &&
            item.longitude !== null &&
            item.latitude !== 0 &&
            item.longitude !== 0
        )
        .map((item: any) => ({
          id: item.id,
          lat: parseFloat(item.latitude),
          lng: parseFloat(item.longitude),
          name: item.deskripsiKomplain || "Komplain",
          status: item.namaStatusKomplain, 
          date: item.tanggalKomplain ? item.tanggalKomplain.split("T")[0] : "-",
          address: item.alamatKomplain || "-",
          tanggapan: item.tanggapan,
          namaDitanggapi: item.namaDitanggapi,
          handlingTeruskan: item.handlingTeruskan
        }));

      iconCache.clear();

      if (locations.value.length > 0) {
        await nextTick();

        setTimeout(() => {
          if (lmap.value?.leafletObject) {
            const firstLoc = locations.value[0];

            if (locations.value.length === 1) {
              lmap.value.leafletObject.setView([firstLoc.lat, firstLoc.lng], 15);
            } else {
              const bounds = L.latLngBounds(
                locations.value.map((loc) => [loc.lat, loc.lng])
              );
              lmap.value.leafletObject.fitBounds(bounds, { padding: [50, 50] });
            }

            lmap.value.leafletObject.invalidateSize();
          }
        }, 500);
      }
    } else {
      locations.value = [];
    }
  } catch (err) {
    console.error("Terjadi kesalahan runtime saat fetchData:", err);
    locations.value = [];
  } finally {
    isLoading.value = false;
  }
}

watch(
  filters,
  () => {
    if (isMounted.value) {
      fetchData();
    }
  },
  { deep: true }
);

watch(
  () => filters.status,
  (newStatus) => {
    if (newStatus === "Semua") {
      legendItems.value.forEach((item) => (item.visible = true));
    } else {
      const matchingStatusItem = statusItems.value.find(
        (item) => item.value === newStatus
      );
      
      if (matchingStatusItem) {
        const statusTitle = matchingStatusItem.title;
        legendItems.value.forEach((item) => {
          item.visible = item.status === statusTitle;
        });
      } else {
        legendItems.value.forEach((item) => (item.visible = true));
      }
    }
  }
);


onMounted(async () => {

  const today = dayjs().format("YYYY-MM-DD");
  const startOfMonth = dayjs().startOf("month").format("YYYY-MM-DD");

  filters.startDate = startOfMonth;
  filters.endDate = today;

  delete (L.Icon.Default.prototype as any)._getIconUrl;

  L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
  });

  await loadStatusKomplain();

  mapReady.value = true;

  await nextTick();

  setTimeout(() => {
    fetchData();
  }, 500);

  isMounted.value = true;
});
</script>