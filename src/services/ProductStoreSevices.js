import httpAxios from "./httpAxios";

const ProductStoreService = {
  getList: async () => {
    // const result = await httpAxios.get(`brand`);
    // return result.banners;
    return await httpAxios.get(`productstore`);
  },

  getById: async (id) => {
    return await httpAxios.get(`productstore/show/${id}`);
  },
  destroy: async (id) => {
    const result = await httpAxios.delete(`productstore/destroy/${id}`);
    return result.data;
  },
};
export default ProductStoreService;
