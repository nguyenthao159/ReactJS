import React, { useEffect, useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { IoArrowBack } from "react-icons/io5";
import { Link, useParams } from "react-router-dom";
import MenuServices from "../../../services/MenuServices";

const MenuShow = () => {
  const { id } = useParams();
  const [menu, setMenus] = useState({});

  useEffect(() => {
    (async () => {
      const result = await MenuServices.show(id);
      setMenus(result.menu);
    })();
  }, [id]);

  return (
    <div className="bg-white shadow-md rounded-lg mt-5 p-5">
      <div className="flex justify-between items-center mb-4">
        <strong className="text-lg">Chi tiết sản phẩm</strong>
        <div>
          <Link
            to="/admin/menu"
            className="bg-blue-500 text-white hover:bg-blue-600 px-3 py-2 rounded mr-2 flex items-center"
          >
            <IoArrowBack className="mr-1" />
            Quay lại
          </Link>
          <Link
            to={`/admin/menu/edit/${id}`}
            className="bg-green-500 text-white hover:bg-green-600 px-3 py-2 rounded flex items-center"
          >
            <FaRegEdit className="mr-1" />
            Chỉnh sửa
          </Link>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-gray-300 px-4 py-2">Thuộc tính</th>
              <th className="border border-gray-300 px-4 py-2">Giá trị</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Id</td>
              <td className="border border-gray-300 px-4 py-2">{menu.id}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Tên</td>
              <td className="border border-gray-300 px-4 py-2">{menu.name}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Slug</td>
              <td className="border border-gray-300 px-4 py-2">{menu.slug}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Link</td>
              <td className="border border-gray-300 px-4 py-2">{menu.link}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Created at</td>
              <td className="border border-gray-300 px-4 py-2">{menu.created_at}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Created by</td>
              <td className="border border-gray-300 px-4 py-2">{menu.created_by}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Updated at</td>
              <td className="border border-gray-300 px-4 py-2">{menu.updated_at}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Updated by</td>
              <td className="border border-gray-300 px-4 py-2">{menu.updated_by || "Null"}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Status</td>
              <td className="border border-gray-300 px-4 py-2">{menu.status}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MenuShow;
