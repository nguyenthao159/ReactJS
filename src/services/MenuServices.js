import httpAxios from "./httpAxios";
const MenuServices={
    index: async () => {
        return (await httpAxios.get("menu"));
      },
      insert: async (data) => {
        return await httpAxios.post("menu/store", data);
      },
      update: async (id, data) => {
        const result = await httpAxios.post(`menu/update/${id}`, data);
        return result.data;
      },
      status: async (id) => {
        const result = await httpAxios.get(`menu/status/${id}`);
        return result.data;
      },
      destroy: async (id) => {
        const result = await httpAxios.delete(`menu/destroy/${id}`);
        return result.data;
      },
      delete: async (id) => {
        return await httpAxios.get(`menu/delete/${id}`);
      },
      restore: async (id) => {
        return await httpAxios.get(`menu/restore/${id}`);
      },
      show: async (id) => {
        return await httpAxios.get(`menu/show/${id}`);
      },
      trash: async () => {
        return await httpAxios.get("menu/trash");
      },
      getListMenu: async (position, parentid) => {
        const result = await httpAxios.get(`menu_list/${position}/${parentid}`);
        return result.data;
      },
}
export default MenuServices;