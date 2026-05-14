import { useAPIs } from "../composables/useAPIs";

const reportService = () => {
  const url = "/report";


  async function getReportKomplain(req: any) {
    return useAPIs(`${url}/komplain`, {
      method: "GET",
      params: req,
    });
  }

  async function getReportKomplainTeruskan(req: any) {
    return useAPIs(`${url}/komplain-teruskan`, {
      method: "GET",
      params: req,
    });
  }

  return {
    getReportKomplain,
    getReportKomplainTeruskan,
  };
};

export default reportService;