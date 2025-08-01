import httpAxios from "./httpAxios";
const OrderDetailServieces={
    index: async () => {
        return await httpAxios.get("orderdetail");
      },
      insert: async (data) => {
        return await httpAxios.post("orderdetail/store", data);
      },
      update: async (id, data) => {
        const result = await httpAxios.post(`orderdetail/update/${id}`, data);
        return result.data;
      },
      status: async (id) => {
        const result = await httpAxios.get(`orderdetail/status/${id}`);
        return result.data;
      },
      destroy: async (id) => {
        const result = await httpAxios.delete(`orderdetail/destroy/${id}`);
        return result.data;
      },
      delete: async (id) => {
        return await httpAxios.get(`orderdetail/delete/${id}`);
      },
      restore: async (id) => {
        return await httpAxios.get(`orderdetail/restore/${id}`);
      },
      show: async (id) => {
        return await httpAxios.get(`orderdetail/show/${id}`);
      },
      trash: async () => {
        return await httpAxios.get("orderdetail/trash");
      },
}
export default OrderDetailServieces;