import httpAxios from "./httpAxios";
const OrderServieces={
    index: async () => {
        return await httpAxios.get("order");
      },
      insert: async (data) => {
        return await httpAxios.post("order/store", data);
      },
      update: async (id, data) => {
        const result = await httpAxios.post(`order/update/${id}`, data);
        return result.data;
      },
      status: async (id) => {
        const result = await httpAxios.get(`order/status/${id}`);
        return result.data;
      },
      destroy: async (id) => {
        const result = await httpAxios.delete(`order/destroy/${id}`);
        return result.data;
      },
      delete: async (id) => {
        return await httpAxios.get(`order/delete/${id}`);
      },
      restore: async (id) => {
        return await httpAxios.get(`order/restore/${id}`);
      },
      show: async (id) => {
        return await httpAxios.get(`order/show/${id}`);
      },
      trash: async () => {
        return await httpAxios.get("order/trash");
      },
}
export default OrderServieces;