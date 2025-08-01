import { useState } from "react";
import PostServices from "../../../services/PostServices";
import { Link,useNavigate} from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";

const PostCreate = () => {
  const navigator = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState(0);
  const [status, setStatus] = useState(2);
  const [thumbnail, setThumbnail] = useState([]);
  const [isLoad, setIsLoad] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (thumbnail.length === 0) {
      alert('Vui lòng chọn ít nhất một hình ảnh.');
      return;
    }
    const post = new FormData();
    post.append("title", title);
    post.append("content", content);
    post.append("description", description);
    post.append("type", type);
    post.append("status", status);
    const inputThumbnail=document.getElementById("thumbnail");
    const thumbnailFile=inputThumbnail.files;
    if(thumbnailFile.length > 0) {
      for(let i=0; i<thumbnailFile.length;i++)
        post.append("thumbnail[]", thumbnailFile[i])
    }
    try {
      const result = await PostServices.insert(post);
      if (result && result.status) {
        alert("post được lưu thành công!");
        setIsLoad(!isLoad); // Trigger a reload
        setTitle("");
        setDescription("");
        setStatus(2);
        setType("");
        setContent("");
        setThumbnail(null);
      } else {
        alert("Lưu post thất bại. Vui lòng kiểm tra lại dữ liệu.");
      }
    } catch (error) {
      console.error("Error saving post:", error);
      alert("Có lỗi xảy ra khi lưu post.");
    }
    (async function () {
      const result = await PostServices.insert(post);
      console.log(result.message);
      navigator("/admin/post", { replace: true });
    })();
  };
  const handleImageChange = (e) => {
    const selectedFiles = e.target.files;
    setThumbnail([...selectedFiles]);
  };
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg border border-gray-200">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Thêm Bai viet</h2>
        <Link to="/admin/post" className="flex items-center text-blue-500 hover:underline">
          <IoArrowBack className="mr-2" />
          Quay lại
        </Link>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="mb-4">
              <label htmlFor="title" className="block mb-2 text-gray-700 font-medium">Tiêu đề</label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="content" className="block mb-2 text-gray-700 font-medium">Chi tiết</label>
              <input
                type="text"
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="description" className="block mb-2 text-gray-700 font-medium">Mô tả</label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>
            <div>
              <label htmlFor="thumbnail" className="block font-semibold text-gray-700">Hình ảnh</label>
              <input
                type="file" 
                id="thumbnail"
                multiple
                onChange={handleImageChange}
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                accept="image/*"
                required
              />
            </div>
          </div>
          <div>
            <div className="mb-4">
              <label htmlFor="type" className="block mb-2 text-gray-700 font-medium">Loại</label>
              <select
                id="type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="0">Post</option>
                <option value="1">Page</option>
              </select>
            </div>
            <div className="mb-4">
              <label htmlFor="status" className="block mb-2 text-gray-700 font-medium">Trạng thái</label>
              <select
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="1">Xuất bản</option>
                <option value="2">Chưa xuất bản</option>
              </select>
            </div>
            <div className="mb-4">
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition duration-200"
              >
                Thêm
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default PostCreate;
