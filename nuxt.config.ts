// Environment variables are now handled via runtimeConfig to allow dynamic updates without rebuild.

import { createResolver } from "@nuxt/kit";
import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";

const { resolve } = createResolver(import.meta.url);

export default defineNuxtConfig({
  ssr: false,

  typescript: {
    shim: false,
  },

  build: {
    transpile: ["vuetify", "@vue-leaflet/vue-leaflet"],
  },

  vite: {
    optimizeDeps: {
      include: ["leaflet", "@vue-leaflet/vue-leaflet"], // bantu prebundle
    },
    ssr: {
      noExternal: ["@vue-leaflet/vue-leaflet"],
    },
  },

  css: ["leaflet/dist/leaflet.css"],

  // Modules
  modules: [
    "@pinia/nuxt",
    "@nuxt-alt/proxy",
    "pinia-plugin-persistedstate/nuxt",
  ],

  // Application metadata
  app: {
    head: {
      title: "Complain Handling Management - CHM",
      link: [
        { rel: "icon", type: "image/png", href: "/chm-symbols.png" }, // Favicon ditambahkan di sini
      ],
    },
  },

  // Nitro configuration
  // nitro: {
  //   serveStatic: true,
  // },

  // Proxy is now handled via server middleware for dynamic runtime configuration
  // proxy: { ... }

  // Dev server handlers
  devServerHandlers: [],

  compatibilityDate: "2024-09-06",

  runtimeConfig: {
    // Private keys that are exposed to the server
    apiHost: process.env.API_HOST || "http://localhost:8098/",

    public: {
      tokenKey: process.env.TOKEN_KEY || "complainhandling2025",
      apiBase: "/api",
      baseUrl: process.env.API_HOST || "http://localhost:8098/",
      domain: process.env.DOMAIN || "http://localhost:3000",
      apiKey: process.env.API_KEY || "",
      firebaseApiKey: process.env.FIREBASE_API_KEY || "",
      firebaseAuthDomain: process.env.FIREBASE_AUTH_DOMAIN || "",
      firebaseProjectId: process.env.FIREBASE_PROJECT_ID || "",
      firebaseStorageBucket: process.env.FIREBASE_STORAGE_BUCKET || "",
      firebaseMessagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "",
      firebaseAppId: process.env.FIREBASE_APP_ID || "",
      firebaseMeasurementId: process.env.FIREBASE_MEASUREMENT_ID || "",
      firebaseVapidKey: process.env.FIREBASE_VAPID_KEY || "",
    },
  },
});