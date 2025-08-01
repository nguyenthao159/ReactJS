import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaRegEdit, FaToggleOff, FaToggleOn } from "react-icons/fa";
import { CiTrash } from "react-icons/ci";
import PostServices from "../../../services/PostServices";
import { BiSolidShow } from "react-icons/bi";
import { IoAdd } from "react-icons/io5";
import { imageURL } from "../../../constants";
const PostList = () => {
  const [posts, setPost] = useState([]);
  const [isLoad, setIsLoad] = useState(false);

  useEffect(() => {
    const fetchPosts = async () => {
      setIsLoad(true);
      try {
        const data = await PostServices.index();
        setPost(data.posts);
      } catch (error) {
        console.error("Failed to fetch posts:", error);
        // alert("Failed to fetch posts. Please try again.");
      } finally {
        setIsLoad(false);
      }
    };

    fetchPosts();
  }, [isLoad]);

  const handleStatus = async (id) => {
    const result = await PostServices.status(id);
    if (result.status === true) {
      alert("Thành công");
      setIsLoad(!isLoad);
    }
  };

  const handleDelete = async (id) => {
    const result = await PostServices.destroy(id);
    if (result.status === true) {
      alert("Thành công");
      setIsLoad(!isLoad);
    }
  };

  return (
    <div className="p-4 bg-white rounded shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Quản Lí Bai Viet</h2>
        <Link
          to="/admin/post/create"
          className="flex items-center px-4 py-2 text-white bg-green-500 rounded hover:bg-green-600"
        >
          <IoAdd className="mr-2" />
          Thêm bai viet
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border-collapse">
          <thead>
            <tr className="text-left bg-gray-200">
              <th className="p-2 border">#</th>
              <th className="p-2 border">ID</th>
              <th className="p-2 border" style={{ width: "60px" }}> Hình ảnh</th>
              <th className="p-2 border">Tiêu đề bài viết</th>
              <th className="p-2 border">Mô tả</th>
              <th className="p-2 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {posts &&
              posts.length > 0 &&
              posts.map((item) => (
                <tr key={item.id} className="hover:bg-gray-100">
                  <td className="p-2 border text-center">
                    <input type="checkbox" />
                  </td>
                  <td className="p-2 border text-center">{item.id}</td>
                  <td className="p-2 border text-center">
                    <img
                      className="img-fluid"
                      src={imageURL + "/posts/" + item.thumbnail}
                      alt={item.thumbnail}
                      />
                    </td>
                  <td className="p-2 border">{item.title}</td>
                  <td className="p-2 border">{item.description}</td>
                  <td className="p-2 border text-center">
                    <div className="flex justify-center space-x-2">
                      <div className="flex space-x-2">
                        <button
                          className={`px-3 py-2 rounded text-white ${
                            item.status === 1
                              ? "bg-green-500 hover:bg-green-600"
                              : "bg-red-500 hover:bg-red-600"
                          } transition duration-150 ease-in-out`}
                          onClick={() => handleStatus(item.id)}
                        >
                          {item.status === 1 ? <FaToggleOn /> : <FaToggleOff />}
                        </button>

                        <Link
                          className="flex items-center px-3 py-2 text-blue-600 hover:underline transition duration-150 ease-in-out"
                          to={`/admin/post/show/${item.id}`}
                        >
                          <BiSolidShow className="mr-1" />
                          <span>Xem</span>
                        </Link>

                        <Link
                          to={`/admin/post/edit/${item.id}`}
                          className="flex items-center px-3 py-2 text-blue-600 hover:underline transition duration-150 ease-in-out"
                        >
                          <FaRegEdit className="mr-1" />
                          <span>Chỉnh sửa</span>
                        </Link>

                        <button
                          className="flex items-center px-3 py-2 text-red-600 hover:underline transition duration-150 ease-in-out"
                          onClick={() => handleDelete(item.id)}
                        >
                          <CiTrash className="mr-1" />
                          <span>Xóa</span>
                        </button>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PostList;
