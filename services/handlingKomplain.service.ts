import { useAPIs } from "../composables/useAPIs";
const handlingKomplainService = () => {
  const url = "/handling-komplain";
  const urlHistory = "/komplain-history";
  const urlEskalasi = "/handling-eskalasi";
  const urlTeruskan = "/handling-teruskan";
  async function retrieve(req: any) {
    return useAPIs(url, {
      method: "GET",
      params: req,
    });
  }

  async function retrieveEskalasi(req: any) {
    return useAPIs(urlEskalasi, {
      method: "GET",
      params: req,
    });
  }

  async function retrieveAll(req: any) {
    return useAPIs(`${url}/all`, {
      method: "GET",
      params: req,
    });
  }

  async function retrieveById(id: any) {
    return useAPIs(`${url}/${id}`, {
      method: "GET",
    });
  }
  async function postToLapor(id: any) {
    return useAPIs(`${url}/send-to-lapor/${id}`, {
      method: "POST",
    });
  }

  async function searchKomplain(nomorKomplain: string) {
    return useAPIs(`${urlHistory}/get-by-nomor/${nomorKomplain}`, {
      method: "GET",
    });
  }

  async function save(req: any) {
    if (req.id) {
      return update(req);
    } else {
      return create(req);
    }
  }

  async function create(req: any) {
    return useAPIs(url, {
      method: "POST",
      body: req,
    });
  }

  async function uploadBukti(req: any) {
    return useAPIs(`${url}/evidence-upload`, {
      method: "POST",
      body: req,
    });
  }

  async function uploadBuktiEvidence(req: any) {
    return useAPIs(`${url}/evidence-upload-clompaint`, {
      method: "POST",
      body: req,
    });
  }

  async function deleteBukti(params: { pathFile: any; id?: string | null }) {
    const qs = new URLSearchParams();
    qs.set("pathFile", params.pathFile);
    if (params.id) qs.set("id", params.id);
    return useAPIs(`${url}/delete-evidence?${qs.toString()}`, {
      method: "POST",
    });
  }

  async function deleteBuktiEvidence(params: {
    pathFile: any;
    id?: string | null;
  }) {
    const qs = new URLSearchParams();
    qs.set("pathFile", params.pathFile);
    if (params.id) qs.set("id", params.id);
    return useAPIs(`${url}/delete-evidence-complaint?${qs.toString()}`, {
      method: "POST",
    });
  }

  async function update(req: any) {
    return useAPIs(`${url}/${req.id}`, {
      method: "PUT",
      body: req,
    });
  }

  async function updateTanggapi(req: any) {
    return useAPIs(`${url}/tanggapan/${req.id}`, {
      method: "PUT",
      body: req,
    });
  }

  async function destroy(id: any) {
    return useAPIs(`${url}/${id}`, {
      method: "DELETE",
    });
  }

  async function saveEskalasi(req: any) {
    return useAPIs(urlEskalasi, {
      method: "POST",
      body: req,
    });
  }

  async function saveTeruskan(req: any) {
    return useAPIs(urlTeruskan + "/create-bulk", {
      method: "POST",
      body: req,
    });
  }

  async function retrieveByIdEskalasi(id: any) {
    return useAPIs(`${urlEskalasi}/${id}`, {
      method: "GET",
    });
  }

  async function updateTanggapiEskalasi(req: any) {
    return useAPIs(`${urlEskalasi}/update-tanggapi/${req.id}`, {
      method: "PUT",
      body: req,
    });
  }

  async function saveAnonymous(req: any) {
    return useAPIs(url + "/save-complaint", {
      method: "POST",
      body: req,
    });
  }

  async function updateClose(req: any) {
    return useAPIs(`${url}/close/${req.id}`, {
      method: "PUT",
      body: req,
    });
  }

  async function deleteBuktiTanggapi(params: {
    pathFile: any;
    id?: string | null;
  }) {
    const qs = new URLSearchParams();
    qs.set("pathFile", params.pathFile);
    if (params.id) qs.set("id", params.id);
    return useAPIs(`${url}/delete-evidence-tanggapi?${qs.toString()}`, {
      method: "POST",
    });
  }

  return {
    retrieve,
    retrieveEskalasi,
    retrieveAll,
    retrieveById,
    searchKomplain,
    save,
    create,
    update,
    updateTanggapi,
    destroy,
    uploadBukti,
    uploadBuktiEvidence,
    deleteBukti,
    deleteBuktiEvidence,
    saveEskalasi,
    retrieveByIdEskalasi,
    updateTanggapiEskalasi,
    saveTeruskan,
    saveAnonymous,
    updateClose,
    deleteBuktiTanggapi,
    postToLapor
  };
};

export default handlingKomplainService;