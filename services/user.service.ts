import { useAPIs } from "../composables/useAPIs";

const userService = () => {
  const url = "/user";
  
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

  async function resetPassword(req: any) {
    return useAPIs(`${url}/password/reset/${req.id}`, {
      method: "PUT",
      body: req,
    });
  }

  async function verifikasiEmail(req: any) {
    return useAPIs(`${url}/verifikasi-email/${req.id}`, {
      method: "PUT",
      body: req,
    });
  }

  async function register(req: any) {
    return useAPIs(`${url}/register`, {
      method: "POST",
      body: req,
    });
  }

  async function updateFoto(req: FormData) {
    return useAPIs(`${url}/update-foto`, {
      method: "POST",
      body: req,
    });
  }

  async function changePassword(req: any) {
    return useAPIs(`${url}/password/${req.id}`, {
      method: "PUT",
      body: req,
    });
  }



  async function forgotPassword(req: { email: string }) {
    return useAPIs(`${url}/forgot-password`, {
      method: "POST",
      body: req,
    });
  }

  async function submitResetPassword(req: { token: string; newPassword: string }) {
    return useAPIs(`${url}/reset-password`, {
      method: "PUT",
      body: req,
    });
  }

  async function validateResetToken(token: string, options: any = {}) { 
    return useAPIs(`${url}/reset-password/validate/${token}`, {
      method: "GET",
      ...options 
    });
  }
  return {
    retrieve,
    retrieveAll,
    retrieveById,
    save,
    create,
    update,
    destroy,
    resetPassword,
    verifikasiEmail,
    register,
    updateFoto,
    changePassword,
    forgotPassword,
    submitResetPassword,
    validateResetToken,
  };
};

export default userService;