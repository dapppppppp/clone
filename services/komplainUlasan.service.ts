import { useAPIs } from "../composables/useAPIs";

const komplainUlasanService = () => {
  const url = "/komplain-ulasan";

  async function retrieve(req: any) {
    return useAPIs(url, {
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

  async function createUlasan(req: any) {
    return useAPIs(`${url}/create-ulasan`, {
      method: "POST",
      body: req,
    });
  }

  async function update(req: any) {
    return useAPIs(`${url}/${req.id}`, {
      method: "PUT",
      body: req,
    });
  }

  async function destroy(id: any) {
    return useAPIs(`${url}/${id}`, {
      method: "DELETE",
    });
  }

  async function resolveById(id: any) {
    return useAPIs(`${url}/detail/${id}`, {
      method: "GET",
    });
  }

  async function getSummary() {
    return useAPIs(`${url}/summary`, {
      method: "GET",
    });
  }

  return {
    retrieve,
    retrieveAll,
    retrieveById,
    resolveById,
    save,
    create,
    createUlasan,
    update,
    destroy,
    getSummary,
  };
};

export default komplainUlasanService;