// plugins/vue-leaflet.client.ts
import { LMap, LTileLayer, LMarker, LPopup, LCircle, LPolyline, LPolygon } from '@vue-leaflet/vue-leaflet'
import L from 'leaflet'
import "leaflet/dist/leaflet.css";

// FIX icon path (karena webpack/vite nggak auto-load icon bawaan leaflet)
delete (L.Icon.Default.prototype as any)._getIconUrl

L.Icon.Default.mergeOptions({
  iconRetinaUrl: new URL('leaflet/dist/images/marker-icon-2x.png', import.meta.url).href,
  iconUrl: new URL('leaflet/dist/images/marker-icon.png', import.meta.url).href,
  shadowUrl: new URL('leaflet/dist/images/marker-shadow.png', import.meta.url).href,
})

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component('LMap', LMap)
  nuxtApp.vueApp.component('LTileLayer', LTileLayer)
  nuxtApp.vueApp.component('LMarker', LMarker)
  nuxtApp.vueApp.component('LPopup', LPopup)
  nuxtApp.vueApp.component('LCircle', LCircle)
  nuxtApp.vueApp.component('LPolyline', LPolyline)
  nuxtApp.vueApp.component('LPolygon', LPolygon)
})
