import { useAPIs } from "../composables/useAPIs";
const sumberKomplainService = () => {
  const url = "/master/sumber-komplain";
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
  
  async function retrieveAllSumber() {
    return useAPIs(`${url}/all-sumber`, {
      method: "GET",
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

  return {
    retrieve,
    retrieveAll,
    retrieveAllSumber,
    retrieveById,
    save,
    create,
    update,
    destroy,
  };
};

export default sumberKomplainService;
