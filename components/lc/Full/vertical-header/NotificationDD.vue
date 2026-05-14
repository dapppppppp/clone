<template>
  <v-menu
    v-model="menuNotif"
    @update:modelValue="menuNotif ? getNotificationByUser() : false"
    :close-on-content-click="true"
  >
    <template v-slot:activator="{ props }">
      <v-btn
        icon
        variant="text"
        color="primary"
        class="custom-hover-primary"
        size="small"
        v-bind="props"
      >
        <v-badge
          v-if="notifications.meta.totalItems > 0"
          :content="
            notifications.meta.totalItems > 99
              ? '99+'
              : notifications.meta.totalItems
          "
          color="primary"
          class="text-caption text-center"
        >
          <BellRingingIcon stroke-width="1.5" size="22" />
        </v-badge>
        <BellRingingIcon v-else stroke-width="1.5" size="22" />
      </v-btn>
    </template>
    <v-sheet rounded="md" width="360" elevation="10">
      <div class="px-8 pb-4 pt-6">
        <div class="d-flex align-center justify-space-between">
          <h6 class="text-h5">Notifikasi</h6>
          <v-chip
            color="primary"
            variant="flat"
            size="small"
            class="text-white"
            v-if="notifications.meta.totalItems"
          >
            {{
              notifications.meta.totalItems > 99
                ? "99+"
                : notifications.meta.totalItems
            }}
            Baru</v-chip
          >
        </div>
      </div>
      <div style="max-height: 400px; overflow-y: auto">
        <v-list class="py-0 theme-list" lines="two">
          <v-list-item
            v-for="item in notifications.items"
            :key="item.title"
            :value="item"
            @click="readNotif(item)"
            color="primary"
            :class="['py-4 px-8', { unread: isUnread(item) }]"
          >
            <template v-slot:prepend>
              <v-badge color="success" location="bottom right" dot>
                <LcFullVerticalSidebarIcon item="Message2Icon" :level="0" />
              </v-badge>
            </template>
            <div class="d-flex align-center">
              <h6 class="text-subtitle-1 font-weight-bold mb-1">
                {{ item.title }}
              </h6>
              <p
                class="ma-0 mb-1 text-subtitle-2 font-weight-regular"
                style="min-width: 36px"
              >
                &nbsp;&nbsp;•&nbsp;&nbsp;{{ formatDiff(item.createdAt) }}
              </p>
            </div>
            <p class="text-subtitle-1 font-weight-regular textSecondary">
              {{ item.message }}
            </p>
          </v-list-item>
          <v-divider></v-divider>
        </v-list>
      </div>
      <div class="py-4 px-6 text-center">
        <v-btn
          @click="readAllNotif"
          color="primary"
          variant="outlined"
          block
          :disabled="!notifications.meta.totalItems"
        >
          Tandai Telah Dibaca
        </v-btn>
      </div>
    </v-sheet>
  </v-menu>
</template>

<script setup lang="ts">
import notificationService from "@/services/notifikasi.service";
import moment from "moment";
import { BellRingingIcon } from "vue-tabler-icons";

const { $firebase } = useNuxtApp() as any;

const authStore = useAuthStore();
const dataUser = computed(() => authStore.dataUser);

const router = useRouter();

const menuNotif = ref(false);
const notifications: any = ref({
  items: [],
  meta: {
    totalItems: 0,
  },
});
const filterNotif = ref({
  pageSize: "100",
  pageNumber: "1",
  sortBy: "createdAt",
  sortType: "desc",
  ignorePagging: true,
});

onMounted(() => {
  getNotificationByUser();

  const off = $firebase.onFcmMessage((e: any) => {
    const data = e.payload?.data || {};

    if (e.source == "foreground") {
      getNotificationByUser();
    }
  });

  onBeforeUnmount(() => off());
});

function formatDiff(v: any) {
  const date = moment(v).format("YYYY-MM-DD HH:mm:ss");
  const diff = moment().diff(date);
  const duration = moment.duration(diff);

  if (duration.asMinutes() < 1) {
    return "sekarang";
  } else if (duration.asHours() < 1) {
    return `${Math.floor(duration.asMinutes())} m`;
  } else if (duration.asDays() < 1) {
    return `${Math.floor(duration.asHours())} j`;
  } else {
    return `${Math.floor(duration.asDays())} h`;
  }
}

function getNotificationByUser() {
  notificationService()
    .retrieveByUser(filterNotif.value)
    .then((res: any) => {
      notifications.value = res.data;
    });
}

function readNotif(item: any) {
  redirectNotif(item);
  notificationService()
    .read([{ id: item.id }])
    .then((res) => {
      getNotificationByUser();
    });
}

function redirectNotif(item: any) {
  let path = "";

  if (item.komplainId) {
    path = `/komplain/daftar-komplain/form?id=${item.komplainId}&mode=detail`;
  } else {
    path = "/dashboard";
  }

  router.push(path);
}

function readAllNotif() {
  let allFilter = { ...filterNotif.value, ignorePagging: true };
  notificationService()
    .retrieveByUser(allFilter)
    .then((res: any) => {
      const allNotif: any = [];
      res.data.items.forEach((el: any) => {
        allNotif.push({ id: el.id });
      });
      if (allNotif.length == 0) {
        return;
      }
      notificationService()
        .read(allNotif)
        .then((res) => {
          getNotificationByUser();
        });
    });
}

function isUnread(item: any) {
  if (!item) return false;
  if (typeof item.read !== "undefined")
    return item.read === false || item.read === 0;
  if (typeof item.isRead !== "undefined")
    return item.isRead === false || item.isRead === 0;
  if (typeof item.status !== "undefined") {
    const s = String(item.status).toLowerCase();
    return s === "unread" || s === "belum";
  }
  return false;
}
</script>

<style scoped>
.unread {
  background-color: #c5fac5;
}
</style>
