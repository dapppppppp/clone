import { useAPIs } from "../composables/useAPIs";

const komplainHistoryService = () => {
  const url = "/komplain-history"; 

  async function getByNomor(nomorKomplain: string) {
    return useAPIs(`${url}/get-by-nomor/${nomorKomplain}`, {
      method: "GET",
    });
  }

  async function getByKomplainId(id: any) {
    return useAPIs(`${url}/get-by-komplain-id/${id}`, {
      method: "GET",
    });
  }

  return {
    getByNomor,
    getByKomplainId,
  };
};

export default komplainHistoryService;