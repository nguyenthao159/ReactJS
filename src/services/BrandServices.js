import httpAxios from "./httpAxios";

const BrandServices = {
  index: async () => {
    return (await httpAxios.get("brand")).data;
  },
  insert: async (data) => {
    return await httpAxios.post("brand/store", data);
  },
  update: async (id, data) => {
    const result = await httpAxios.post(`brand/update/${id}`, data);
    return result.data;
  },
  status: async (id) => {
    const result = await httpAxios.get(`brand/status/${id}`);
    return result.data;
  },
  destroy: async (id) => {
    const result = await httpAxios.delete(`brand/destroy/${id}`);
    return result.data;
  },
  delete: async (id) => {
    return await httpAxios.get(`brand/delete/${id}`);
  },
  restore: async (id) => {
    return await httpAxios.get(`brand/restore/${id}`);
  },
  show: async (id) => {
    return await httpAxios.get(`brand/show/${id}`);
  },
  trash: async () => {
    return await httpAxios.get("brand/trash");
  },getAllBrand: async ()=> {
    const result = await httpAxios.get(`brand_all`);
     return result.data;
 },
getBrandItem: async (slug)=> {
const result = await httpAxios.get(`brand_item/${slug}`);
 return result.data;
},
getListBrand: async () => {
  const result = await httpAxios.get("brand-list");
  return result.data;
},
};
export default BrandServices;
