import httpAxios from "./httpAxios";

const ProductService = {
  //Backend
  index: async () => {
    return (await httpAxios.get("product")).data;
  },
  insert: async (data) => {
    return await httpAxios.post(`product/store`, data);
  },
  update: async (id, data) => {
    const result = await httpAxios.post(`product/update/${id}`, data);
    return result.data;
  },
  status: async (id) => {
    const result = await httpAxios.get(`product/status/${id}`);
    return result.data;
  },
  destroy: async (id) => {
    const result = await httpAxios.delete(`product/destroy/${id}`);
    return result.data;
  },
  delete: async (id) => {
    return await httpAxios.get(`product/delete/${id}`);
  },
  restore: async (id) => {
    return await httpAxios.get(`product/restore/${id}`);
  },
  show: async (id) => {
    return await httpAxios.get(`product/show/${id}`);
  },
  trash: async () => {
    return await httpAxios.get("product/trash");
  },
  getListProductNew: async (limit) => {
    return await httpAxios.get(`product-new/${limit}`);
  },
  getListProductSale: async (limit) => {
    return await httpAxios.get(`product_sale/${limit}`);
  },
  getListProductBestSeller: async (limit) => {
    return await httpAxios.get(`product_bestseller/${limit}`);
  },
  getListProductsAll: async (
    page = 1,
    limit = 8,
    sortType = "created_at",
    sortOrder = "DESC",
    priceMin = null,
    priceMax = null,
    brandId = null,
    categoryId = null
  ) => {
    try {
      const response = await httpAxios.get('/tc-san-pham', {
        params: {
          page,
          limit,
          sortby: sortType,
          sortorder: sortOrder,
          price_min: priceMin,
          price_max: priceMax,
          brand_id: brandId,
          category_id: categoryId,
        },
      });
      return response.data;
    } catch (error) {
      console.error("Failed to fetch products:", error);
      throw error;
    }
  },
  getProductAll : async () => {
    return await httpAxios.get(`product_all`)
  },
  getListProductDetail: async (slug, limitother = 8) => {
    const result = await httpAxios.get(`product-detail/${slug}/${limitother}`);
    return result.data;
  },
  getListProductBrand: async (brandid,limit)=> {
    const result = await httpAxios.get(`product-brand/${brandid}/${limit}`);
     return result.data;
 },
 getListProductCate: async (categoryid, limit) => {
    const result = await httpAxios.get(
      `product_category/${categoryid}/${limit}`
    );
    return result.data;
  },
};
export default ProductService;
