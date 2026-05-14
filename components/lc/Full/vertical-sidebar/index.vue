<template>
  <v-navigation-drawer
    left
    v-model="customizer.Sidebar_drawer"
    elevation="0"
    rail-width="75"
    app
    class="leftSidebar"
    :rail="customizer.mini_sidebar"
    expand-on-hover
    width="270"
  >
    <v-locale-provider v-if="customizer.setRTLLayout" rtl>
      <div class="pa-5">
        <LcFullLogoRtlLogo />
      </div>
    </v-locale-provider>
    <v-locale-provider v-else>
      <div class="pa-3 text-center">
        <img
          v-if="systemLogoUrl"
          :src="`/api/files?path=${systemLogoUrl}`"
          style="width: 65%"
          alt="Logo Sistem"
        />
        <v-progress-circular
          v-else
          indeterminate
          color="primary"
        ></v-progress-circular>
      </div>
    </v-locale-provider>

    <perfect-scrollbar class="scrollnavbar">
      <v-list class="pa-4" density="compact">
        <template v-for="item in computedMenus" :key="item.name">
          <LcFullVerticalSidebarNavGroup :item="item" v-if="item.header" />
          <LcFullVerticalSidebarNavCollapse
            class="leftPadding"
            :item="item"
            :level="0"
            v-else-if="item.children"
          />
          <LcFullVerticalSidebarNavItem
            :item="item"
            v-else
            class="leftPadding"
          />
          </template>
      </v-list>
      <div class="pa-6 userbottom">
        <LcFullVerticalSidebarProfile />
      </div>
    </perfect-scrollbar>
  </v-navigation-drawer>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { useCustomizerStore } from "@/stores/customizer";
import { useAuthStore } from "@/stores/auth";
import menuService from "../../../../services/menu.service";
import appConfigService from "@/services/app_config.service";
import sidebarItems from "./sidebarItem";

const customizer = useCustomizerStore();
const authStore = useAuthStore();

const systemLogoUrl = ref(null);

const computedMenus = computed(() => authStore.dataMenus);

onMounted(async () => {
  try {
    const res = await appConfigService().retrievePublicById("CONF01");
    systemLogoUrl.value = res.data.logo;
  } catch (error) {
    console.error("Gagal mengambil konfigurasi logo:", error);
  }
});
</script>