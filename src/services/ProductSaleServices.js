import httpAxios from "./httpAxios";

const ProductSaleService = {
    getList: async ()=> {
        // const result = await httpAxios.get(`brand`);
        // return result.banners;
        return await httpAxios.get(`productsale`);
    },
    getById: async (id) => {
        return await httpAxios.get(`productsale/show/${id}`);
    },
    destroy: async (id) => {
        const result = await httpAxios.delete(`productsale/destroy/${id}`);
        return result.data;
      },
      insert: async (data) => {
        return await httpAxios.post(`productsale/store`, data);
      },
}
export default ProductSaleService;