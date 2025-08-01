import httpAxios from "./httpAxios";
const CategoryServices={
    index: async () => {
        return (await httpAxios.get("category")).data;
      },
      insert: async (data) => {
        return await httpAxios.post("category/store", data);
      },
      update: async (id, data) => {
        const result = await httpAxios.post(`category/update/${id}`, data);
        return result.data;
      },
      status: async (id) => {
        const result = await httpAxios.get(`category/status/${id}`);
        return result.data;
      },
      destroy: async (id) => {
        const result = await httpAxios.delete(`category/destroy/${id}`);
        return result.data;
      },
      delete: async (id) => {
        return await httpAxios.get(`category/delete/${id}`);
      },
      restore: async (id) => {
        return await httpAxios.get(`category/restore/${id}`);
      },
      show: async (id) => {
        return await httpAxios.get(`category/show/${id}`);
      },
      trash: async () => {
        return await httpAxios.get("category/trash");
      },
      // getListCategoryId: async (id) => {
      //   return await httpAxios.get("category");
      // },
      getAllCategory: async ()=> {
        return await httpAxios.get('category_all');
         
     },
}
export default CategoryServices;