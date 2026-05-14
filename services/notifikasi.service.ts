import { useAPIs } from "../composables/useAPIs";

const notificationService = () => {
  const url = "/Notifikasi";

  async function retrieveByUser(req: any) {
    return useAPIs(`${url}/user`, {
      method: "GET",
      params: req, 
    });
  }

  async function read(req: any) {
    return useAPIs(`${url}/read`, {
      method: "PUT",
      body: req,
    });
  }

  return {
    retrieveByUser,
    read,
  };
};

export default notificationService;