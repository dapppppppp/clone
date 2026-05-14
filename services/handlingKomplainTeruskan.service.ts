import { useAPIs } from "../composables/useAPIs";

const handlingKomplainTeruskanService = () => {
  const url = "/handling-teruskan";

  async function retrieve(req: any) {
    return useAPIs(url, {
      method: "GET",
      params: req,
    });
  }

  async function updateTanggapi(req: any) {
    return useAPIs(`${url}/update-tanggapi/${req.id}`, {
      method: "PUT",
      body: req,
    });
  }

  async function updateTeruskanClose(id: string, data: any) {
    return useAPIs(`${url}/update-close/${id}`, {
      method: "PUT",
      body: data,
    });
  }

  async function retrieveById(id: string) {
    return useAPIs(`${url}/${id}`, {
      method: "GET",
    });
  }

  return {
    retrieve,
    updateTanggapi,
    updateTeruskanClose,
    retrieveById
  };
}

export default handlingKomplainTeruskanService;