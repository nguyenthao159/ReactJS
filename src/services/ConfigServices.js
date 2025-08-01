import httpAxios from "./httpAxios";
const CofigServieces={
    index: async () => {
        return await httpAxios.get("config");
      },
      insert: async (data) => {
        return await httpAxios.post("config/store", data);
      },
      update: async (id, data) => {
        const result = await httpAxios.post(`config/update/${id}`, data);
        return result.data;
      },
      status: async (id) => {
        const result = await httpAxios.get(`config/status/${id}`);
        return result.data;
      },
      destroy: async (id) => {
        const result = await httpAxios.delete(`config/destroy/${id}`);
        return result.data;
      },
      delete: async (id) => {
        return await httpAxios.get(`config/delete/${id}`);
      },
      restore: async (id) => {
        return await httpAxios.get(`config/restore/${id}`);
      },
      show: async (id) => {
        return await httpAxios.get(`config/show/${id}`);
      },
      trash: async () => {
        return await httpAxios.get("config/trash");
      },

}
export default CofigServieces;