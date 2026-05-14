import { defineStore } from "pinia";
import { useCookies } from "vue3-cookies";
import { useToast } from "@/composables/useToast";
import { useAPIs } from "@/composables/useAPIs";
interface authType {
  user?: any;
  token?: any;
  loggedIn?: boolean;
  menus?: Array<any>;
  permissions?: Array<any>;
}

export const useAuthStore = defineStore({
  id: "auth",
  state: (): authType => ({
    user: {},
    token: null,
    loggedIn: false,
    menus: [],
    permissions: [],
  }),
  persist: true,
  actions: {
    async initFCM() {
      const { $firebase } = useNuxtApp() as any;

      await $firebase.getFcmToken().then(async (token: any) => {
        await useAPIs(`/user/fcm-token/${this.user.id}`, {
          method: "PUT",
          body: {
            id: this.user.id,
            device: "WEB",
            fcmToken: token,
          },
        });
      });
    },

    async login(payload: any) {
      try {
        const config = useRuntimeConfig();
        const router = useRouter();
        const { cookies } = useCookies();

        const { data }: any = await useAPIs("/user/login", {
          method: "POST",
          body: payload,
        }).catch((err) => {
          if (err.data) {
            useToast("error", err.data.message);
          }
          throw err; 
        });

        if (data.success == false) {
          useToast("error", data.message);
          throw data; 
        }

        cookies.set(config.public.tokenKey, data.token.AccessToken);
        this.user = data.user;
        this.token = data.token;
        this.loggedIn = true;

        this.initFCM();

        router.push("/dashboard");
      } catch (err) {
        console.log("error.login", err);
        throw err;
      } finally {
        console.log("Finally Login");
        // window.$nuxt.$root.$loading.finish()
      }
    },

    async logout() {
      const router = useRouter();
      router.push("/");
      await useAPIs(`/user/fcm-token/${this.user.id}`, {
        method: "PUT",
        body: {
          id: this.user.id,
          device: "WEB",
          fcmToken: "",
        },
      });

      this.loggedIn = false;
      this.token = null;
      this.loggedIn = false;
      this.menus = [];
      this.permissions = [];

      const config = useRuntimeConfig();
      const { cookies } = useCookies();
      cookies.remove(config.public.tokenKey);
      localStorage.clear();
    },

    async loadAuthMenu(payload: any) {
      let permissions: any = [];
      await useAPIs("/menu-role", {
        method: "GET",
        params: {
          roleId: payload.roleId,
          commodityId: payload.commodityId,
        },
      })
        .then((res) => {
          const data = res.data || [];
          this.menus = data;
          data.forEach((el: any) => {
            if (el.permissionList) {
              el.permissionList.forEach((els: any) => {
                permissions.push(els);
              });
            }

            if (el.children) {
              el.children.forEach((el2: any) => {
                if (el2.permissionList) {
                  el2.permissionList.forEach((els2: any) => {
                    permissions.push(els2);
                  });
                }
              });
            }
          });

          this.permissions = permissions;
        })
        .catch((err) => {
          if (err.data) {
            useToast("error", err.data.message);
          }
          return err;
        });
    },

    async fetchUser() {
      try {
        if (this.user?.id) {
          const response = await useAPIs(`/user/${this.user.id}`, {
            method: "GET",
          });
          this.user = response.data || response;
          return response;
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        if (typeof error === "object" && error !== null && "data" in error) {
          useToast("error", (error as any).data.message);
        }
        throw error;
      }
    },

    updateUserData(userData: any) {
      this.user = { ...this.user, ...userData };
    },

    updateUserPhoto(photoPath: string) {
      if (this.user) {
        this.user = { ...this.user, foto: photoPath };
      }
    },
  },
  getters: {
    dataUser: (state) => state.user,
    dataMenus: (state) => state.menus,
    dataPermissions: (state) => state.permissions,
    statusLogin: (state) => state.loggedIn,
    getToken: (state) => state.token,
  },
});
