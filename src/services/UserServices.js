import httpAxios from "./httpAxios";
const UserServices={
    index: async () => {
        return await httpAxios.get("user");
      },
      insert: async (data) => {
        return await httpAxios.post("user/store", data);
      },
      update: async (id, data) => {
        const result = await httpAxios.post(`user/update/${id}`, data);
        return result.data;
      },
      status: async (id) => {
        const result = await httpAxios.get(`user/status/${id}`);
        return result.data;
      },
      destroy: async (id) => {
        const result = await httpAxios.delete(`user/destroy/${id}`);
        return result.data;
      },
      delete: async (id) => {
        return await httpAxios.get(`user/delete/${id}`);
      },
      restore: async (id) => {
        return await httpAxios.get(`user/restore/${id}`);
      },
      show: async (id) => {
        return await httpAxios.get(`user/show/${id}`);
      },
      trash: async () => {
        return await httpAxios.get("user/trash");
      },
}
export default UserServices;