import httpAxios from "./httpAxios";
const PostServices={
    index: async () => {
        return (await httpAxios.get("post")).data;
      },
      insert: async (data) => {
        return await httpAxios.post("post/store", data);
      },
      update: async (id, data) => {
        const result = await httpAxios.post(`post/update/${id}`, data);
        return result.data;
      },
      status: async (id) => {
        const result = await httpAxios.get(`post/status/${id}`);
        return result.data;
      },
      destroy: async (id) => {
        const result = await httpAxios.delete(`post/destroy/${id}`);
        return result.data;
      },
      delete: async (id) => {
        return await httpAxios.get(`post/delete/${id}`);
      },
      restore: async (id) => {
        return await httpAxios.get(`post/restore/${id}`);
      },
      show: async (id) => {
        return await httpAxios.get(`post/show/${id}`);
      },
      trash: async () => {
        return await httpAxios.get("post/trash");
      },
      getListPostNew: async (limit) => {
        const result = await httpAxios.get(`post_new/${limit}`);
        return result.data;
      },
      getAllPost: async (limit)=> {
        const result = await httpAxios.get(`post-all/${limit}`);
         return result.data;
     },
     getPostDetail: async (slug, limitother) => {
      const result = await httpAxios.get(`post-detail/${slug}/${limitother}`);
      return result.data;
    },
    getPostTopic: async (limit)=> {
      const result = await httpAxios.get(`post-topic/${limit}`);
       return result.data;
   },
}
export default PostServices;