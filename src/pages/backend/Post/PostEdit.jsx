import { useEffect, useState } from "react";
import PostServices from "../../../services/PostServices";
import { useNavigate, useParams, Link } from "react-router-dom";

const PostEdit = () => {
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState(0);
  const [status, setStatus] = useState(2);
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const data = await PostServices.update(id);
        const postData = data.posts;
        setTitle(postData.title);
        setDetail(postData.detail);
        setType(postData.type);
        setDescription(postData.description);
        setStatus(postData.status);
      } catch (error) {
        console.error("Failed to fetch post:", error);
      }
    };

    fetchPost();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const postData = new FormData();

    postData.append("title", title);
    postData.append("detail", detail);
    postData.append("description", description);
    const inputThumbnail=document.getElementById("thumbnail");
    const thumbnailFile=inputThumbnail.files;
    if(thumbnailFile.length > 0) {
      for(let i=0; i<thumbnailFile.length;i++)
        postData.append("thumbnail[]", thumbnailFile[i])
    }
    postData.append("type", type);
    postData.append("status", status);

    try {
      await PostServices.update(id, postData);
      navigate("/admin/post", { replace: true });
    } catch (error) {
      console.error("Failed to update post:", error);
    }
  };

  if (!post) return <div>Loading...</div>; // Loading state

  return (
    <div className="max-w-5xl mx-auto p-4 bg-white shadow-lg rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Quản lý Bài Viết</h2>
        <Link to="/admin/post" className="btn btn-danger text-white px-4 py-2 rounded">
          Quay về trang chủ
        </Link>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="col-span-2">
            <div className="mb-4">
              <label htmlFor="title" className="block mb-2 text-sm font-medium">Tiêu đề</label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="border border-gray-300 rounded-md p-2 w-full"
                required
              />
            </div>
            <div className="mb-4">
              <label htmlFor="detail" className="block mb-2 text-sm font-medium">Chi tiết</label>
              <input
                type="text"
                id="detail"
                value={detail}
                onChange={(e) => setDetail(e.target.value)}
                className="border border-gray-300 rounded-md p-2 w-full"
                required
              />
            </div>
            <div className="mb-4">
              <label htmlFor="description" className="block mb-2 text-sm font-medium">Mô tả</label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="border border-gray-300 rounded-md p-2 w-full"
                required
              ></textarea>
            </div>
            <div className="mb-4">
              <label htmlFor="image" className="block mb-2 text-sm font-medium">Hình ảnh</label>
              <input type="file" id="image" className="border border-gray-300 rounded-md p-2 w-full" />
            </div>
          </div>
          <div className="col-span-1">
            <div className="mb-4">
              <label htmlFor="type" className="block mb-2 text-sm font-medium">Loại</label>
              <select
                name="type"
                id="type"
                value={type}
                onChange={(e) => setType(Number(e.target.value))}
                className="border border-gray-300 rounded-md p-2 w-full"
              >
                <option value="0">Bài viết</option>
                <option value="1">Trang</option>
              </select>
            </div>
            <div className="mb-4">
              <label htmlFor="status" className="block mb-2 text-sm font-medium">Trạng thái</label>
              <select
                name="status"
                id="status"
                value={status}
                onChange={(e) => setStatus(Number(e.target.value))}
                className="border border-gray-300 rounded-md p-2 w-full"
              >
                <option value="1">Xuất bản</option>
                <option value="2">Chưa xuất bản</option>
              </select>
            </div>
            <div className="mb-4">
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-200"
              >
                Cập nhật
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default PostEdit;
