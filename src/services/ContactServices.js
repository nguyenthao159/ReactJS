import httpAxios from "./httpAxios";
const ContactServieces={
    index: async () => {
        return await httpAxios.get("contact");
      },
      insert: async (data) => {
        return await httpAxios.post("contact/store", data);
      },
      update: async (id, data) => {
        const result = await httpAxios.post(`contact/update/${id}`, data);
        return result.data;
      },
      status: async (id) => {
        const result = await httpAxios.get(`contact/status/${id}`);
        return result.data;
      },
      destroy: async (id) => {
        const result = await httpAxios.delete(`contact/destroy/${id}`);
        return result.data;
      },
      delete: async (id) => {
        return await httpAxios.get(`contact/delete/${id}`);
      },
      restore: async (id) => {
        return await httpAxios.get(`contact/restore/${id}`);
      },
      show: async (id) => {
        return await httpAxios.get(`contact/show/${id}`);
      },
      trash: async () => {
        return await httpAxios.get("contact/trash");
      },

}
export default ContactServieces;