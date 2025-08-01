import React, { useEffect, useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { IoArrowBack } from "react-icons/io5";
import { Link, useParams } from "react-router-dom";
import TopicServices from "../../../services/TopicServices";

const TopicShow = () => {
  const { id } = useParams();
  const [topic, setTopics] = useState({});
  
  useEffect(() => {
    (async () => {
      const result = await TopicServices.show(id);
      setTopics(result.topic);
    })();
  }, [id]);

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-md rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Chi tiết sản phẩm</h2>
        <div>
          <Link
            to="/admin/topic"
            className="btn btn-sm bg-blue-500 text-white rounded px-4 py-2 hover:bg-blue-600 mr-2"
          >
            <IoArrowBack className="inline mr-1" />
            Quay lại
          </Link>
          <Link
            to={`/admin/topic/edit/${id}`}
            className="btn btn-sm bg-green-500 text-white rounded px-4 py-2 hover:bg-green-600"
          >
            <FaRegEdit className="inline mr-1" />
            Chỉnh sửa
          </Link>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-300">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b-2 border-gray-300 text-left">Thuộc tính</th>
              <th className="py-2 px-4 border-b-2 border-gray-300 text-left">Giá trị</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border-b border-gray-300 px-4 py-2">Id</td>
              <td className="border-b border-gray-300 px-4 py-2">{topic.id}</td>
            </tr>
            <tr>
              <td className="border-b border-gray-300 px-4 py-2">Tên</td>
              <td className="border-b border-gray-300 px-4 py-2">{topic.name}</td>
            </tr>
            <tr>
              <td className="border-b border-gray-300 px-4 py-2">Slug</td>
              <td className="border-b border-gray-300 px-4 py-2">{topic.slug}</td>
            </tr>
            <tr>
              <td className="border-b border-gray-300 px-4 py-2">Description</td>
              <td className="border-b border-gray-300 px-4 py-2">{topic.description}</td>
            </tr>
            <tr>
              <td className="border-b border-gray-300 px-4 py-2">Created at</td>
              <td className="border-b border-gray-300 px-4 py-2">{topic.created_at}</td>
            </tr>
            <tr>
              <td className="border-b border-gray-300 px-4 py-2">Created by</td>
              <td className="border-b border-gray-300 px-4 py-2">{topic.created_by}</td>
            </tr>
            <tr>
              <td className="border-b border-gray-300 px-4 py-2">Updated at</td>
              <td className="border-b border-gray-300 px-4 py-2">{topic.updated_at}</td>
            </tr>
            <tr>
              <td className="border-b border-gray-300 px-4 py-2">Updated by</td>
              <td className="border-b border-gray-300 px-4 py-2">{topic.updated_by || "Null"}</td>
            </tr>
            <tr>
              <td className="border-b border-gray-300 px-4 py-2">Status</td>
              <td className="border-b border-gray-300 px-4 py-2">{topic.status}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TopicShow;
