import React, { useEffect, useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { IoArrowBack } from "react-icons/io5";
import { Link, useParams } from "react-router-dom";
import UserServices from "../../../services/UserServices";

const UserShow = () => {
  const { id } = useParams();
  const [user, setUsers] = useState([]);
  
  useEffect(() => {
    (async () => {
      const result = await UserServices.show(id);
      setUsers(result.user);
    })();
  }, [id]);

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Chi tiết sản phẩm</h2>
        <div>
          <Link
            to="/admin/user"
            className="inline-flex items-center px-3 py-2 text-white bg-blue-500 rounded-md hover:bg-blue-600 mr-2"
          >
            <IoArrowBack className="mr-1" />
            Quay lại
          </Link>
          <Link
            to={`/admin/user/edit/${id}`}
            className="inline-flex items-center px-3 py-2 text-white bg-green-500 rounded-md hover:bg-green-600"
          >
            <FaRegEdit className="mr-1" />
            Chỉnh sửa
          </Link>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-4 py-2 text-left">Thuộc tính</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Giá trị</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Id</td>
              <td className="border border-gray-300 px-4 py-2">{user.id}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Brand id</td>
              <td className="border border-gray-300 px-4 py-2">{user.brand_id}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Category id</td>
              <td className="border border-gray-300 px-4 py-2">{user.category_id}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Tên</td>
              <td className="border border-gray-300 px-4 py-2">{user.name}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Slug</td>
              <td className="border border-gray-300 px-4 py-2">{user.slug}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Ảnh</td>
              <td className="border border-gray-300 px-4 py-2">
                <img
                  src={`users/${user.image}`}
                  alt=""
                  className="h-24"
                />
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Email</td>
              <td className="border border-gray-300 px-4 py-2">{user.email}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Phone</td>
              <td className="border border-gray-300 px-4 py-2">{user.phone}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Username</td>
              <td className="border border-gray-300 px-4 py-2">{user.username}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Password</td>
              <td className="border border-gray-300 px-4 py-2">{user.password}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Address</td>
              <td className="border border-gray-300 px-4 py-2">{user.address}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Roles</td>
              <td className="border border-gray-300 px-4 py-2">{user.roles}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Gender</td>
              <td className="border border-gray-300 px-4 py-2">{user.gender}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Created at</td>
              <td className="border border-gray-300 px-4 py-2">{user.created_at}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Created by</td>
              <td className="border border-gray-300 px-4 py-2">{user.created_by}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Updated at</td>
              <td className="border border-gray-300 px-4 py-2">{user.updated_at}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Updated by</td>
              <td className="border border-gray-300 px-4 py-2">{user.updated_by || "Null"}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Status</td>
              <td className="border border-gray-300 px-4 py-2">{user.status}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserShow;
