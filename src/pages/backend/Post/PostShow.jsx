import React, { useEffect, useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { IoArrowBack } from "react-icons/io5";
import { Link, useParams } from "react-router-dom";
import PostServices from "../../../services/PostServices";

const PostShow = () => {
  const { id } = useParams();
  const [post, setPost] = useState({}); // Initialize post as an object instead of an array

  useEffect(() => {
    (async () => {
      const result = await PostServices.show(id);
      setPost(result.posts);
    })();
  }, [id]);

  return (
    <div className="p-4">
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex justify-between mb-4">
          <h2 className="text-xl font-bold">Chi tiết sản phẩm</h2>
          <div>
            <Link
              to="/admin/post"
              className="btn btn-primary bg-blue-500 text-white px-4 py-2 rounded mr-2 hover:bg-blue-600"
            >
              <IoArrowBack className="inline-block mr-2" />
              Quay lại
            </Link>
            <Link
              to={`/admin/post/edit/${id}`}
              className="btn btn-success bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              <FaRegEdit className="inline-block mr-2" />
              Chỉnh sửa
            </Link>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border border-gray-200">
            <thead>
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left">Thuộc tính</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Giá trị</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Id</td>
                <td className="border border-gray-300 px-4 py-2">{post.id}</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Tên</td>
                <td className="border border-gray-300 px-4 py-2">{post.name}</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Slug</td>
                <td className="border border-gray-300 px-4 py-2">{post.slug}</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Ảnh</td>
                <td className="border border-gray-300 px-4 py-2">
                  <img
                    src={`posts/${post.image}`}
                    alt=""
                    className="h-24 object-cover"
                  />
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Detail</td>
                <td className="border border-gray-300 px-4 py-2">{post.detail}</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Description</td>
                <td className="border border-gray-300 px-4 py-2">{post.description}</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Created at</td>
                <td className="border border-gray-300 px-4 py-2">{post.created_at}</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Created by</td>
                <td className="border border-gray-300 px-4 py-2">{post.created_by}</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Updated at</td>
                <td className="border border-gray-300 px-4 py-2">{post.updated_at}</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Updated by</td>
                <td className="border border-gray-300 px-4 py-2">{post.updated_by || "Null"}</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Status</td>
                <td className="border border-gray-300 px-4 py-2">{post.status}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PostShow;
