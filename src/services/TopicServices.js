import httpAxios from "./httpAxios";
const TopicServices={
    index: async () => {
        return (await httpAxios.get("topic"));
      },
      insert: async (data) => {
        return await httpAxios.post("topic/store", data);
      },
      update: async (id, data) => {
        const result = await httpAxios.post(`topic/update/${id}`, data);
        return result.data;
      },
      status: async (id) => {
        const result = await httpAxios.get(`topic/status/${id}`);
        return result.data;
      },
      destroy: async (id) => {
        const result = await httpAxios.delete(`topic/destroy/${id}`);
        return result.data;
      },
      delete: async (id) => {
        return await httpAxios.get(`topic/delete/${id}`);
      },
      restore: async (id) => {
        return await httpAxios.get(`topic/restore/${id}`);
      },
      show: async (id) => {
        return await httpAxios.get(`topic/show/${id}`);
      },
      trash: async () => {
        return await httpAxios.get("topic/trash");
      },
}
export default TopicServices;