import httpAxios from "./httpAxios";

const BannerServices = {
  index: async () => {
    return ((await httpAxios.get("banner")).data);
  },
  insert: async (data) => {
    return await httpAxios.post("banner/store", data);
  },
  update: async (id, data) => {
    const result = await httpAxios.post(`banner/update/${id}`, data);
    return result.data;
  },
  status: async (id) => {
    const result = await httpAxios.get(`banner/status/${id}`);
    return result.data;
  },
  destroy: async (id) => {
    const result = await httpAxios.delete(`banner/destroy/${id}`);
    return result.data;
  },
  delete: async (id) => {
    return await httpAxios.get(`banner/delete/${id}`);
  },
  restore: async (id) => {
    return await httpAxios.get(`banner/restore/${id}`);
  },
  show: async (id) => {
    return await httpAxios.get(`banner/show/${id}`);
  },
  trash: async () => {
    return await httpAxios.get("banner/trash");
  },
  getListSlider:async(position,limit)=>{
    const result = await httpAxios.get(`banner-list/${position}/${limit}`);
     return result.data;
 }
};
export default BannerServices;
