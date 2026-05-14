import { useAPIs } from "@/composables/useAPIs";

const dashboardService = () => {
  const url = "/dashboard";

  async function getCountStatusKomplain(params: any) {
    return useAPIs(`${url}/get-status-komplain`, {
      method: "GET",
      params: params,
    });
  }

  async function getStatistikStatusKomplain(params: any) {
    return useAPIs(`${url}/statistik-status-komplain`, {
      method: "GET",
      params: params,
    });
  }

  async function getResponseTimeTeruskan(params: any) {
    return useAPIs(`${url}/response-time-teruskan`, {
      method: "GET",
      params: params,
    });
  }

  async function getCountLaporanInstansi(params: any) {
    return useAPIs(`${url}/count-laporan-instansi`, {
      method: "GET",
      params: params,
    });
  }

  async function getCountJenisLaporan(params: any) {
    return useAPIs(`${url}/count-jenis-laporan`, {
      method: "GET",
      params: params,
    });
  }

  async function getCountSumberLaporan(params: any) {
    return useAPIs(`${url}/count-sumber-laporan`, {
      method: "GET",
      params: params,
    });
  }

  async function getWordCloud(params: any) {
    return useAPIs(`${url}/word-cloud`, {
      method: "GET",
      params: params,
    });
  }

  async function getTrendLaporanTeruskan(params: any) {
    return useAPIs(`${url}/trend-laporan-teruskan`, {
      method: "GET",
      params: params,
    });
  }


  async function getTotalLaporan() {
    return useAPIs(`${url}/total-laporan`, {
      method: "GET",
    });
  }

  async function getInstansiTerhubung() {
    return useAPIs(`${url}/instansi-terhubung`, {
      method: "GET",
    });
  }

  return {
    getCountStatusKomplain,
    getStatistikStatusKomplain,
    getResponseTimeTeruskan,
    getCountLaporanInstansi,
    getCountJenisLaporan,
    getCountSumberLaporan,
    getWordCloud,
    getTrendLaporanTeruskan,
    getTotalLaporan,
    getInstansiTerhubung,
  };
};

export default dashboardService;