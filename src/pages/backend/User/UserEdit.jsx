import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import UserServices from "../../../services/UserServices";

const UserEdit = () => {
  const [user, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [address, setAddress] = useState("");
  const [roles, setRoles] = useState("customer");
  const [status, setStatus] = useState(2);
  const [gender, setGender] = useState(1);
  const { id } = useParams();
  const navigitor = useNavigate();

  useEffect(() => {
    (async () => {
      const data = await UserServices.update(id);
      const cate = data.user;
      setName(cate.name);
      setEmail(cate.email);
      setPhone(cate.phone);
      setPassword(cate.password);
      setStatus(cate.status);
      setAddress(cate.address);
      setRoles(cate.roles);
      setGender(cate.gender);
      setUsername(cate.username);
    })();
  }, [id]);

  const handleSave = (e) => {
    e.preventDefault();
    const file_image = document.getElementById("image");
    let image = "";
    if (file_image.files.length > 0) {
      image = file_image.files[0];
    }
    var user = new FormData();
    user.append("name", name);
    user.append("email", email);
    user.append("phone", phone);
    user.append("username", username);
    user.append("password", password);
    user.append("address", address);
    user.append("roles", roles);
    user.append("image", image);
    user.append("status", status);
    user.append("gender", gender);
    UserServices.update(id, user).then(() => {
      navigitor("/admin/user", { replace: true });
    });
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-md rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Quản Lí Nguoi Dung</h2>
        <Link
          className="bg-red-500 text-white rounded px-4 py-2 hover:bg-red-600"
          to="/admin/user"
        >
          Quay Ve trang chu
        </Link>
      </div>
      <form onSubmit={handleSave}>
        <div className="mb-4">
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">Tên</label>
          <input
            type="text"
            id="name"
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            id="email"
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Số điện thoại</label>
          <input
            type="text"
            id="phone"
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label htmlFor="username" className="block text-sm font-medium text-gray-700">Tên người dùng</label>
          <input
            type="text"
            id="username"
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">Mật khẩu</label>
          <input
            type="password"
            id="password"
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label htmlFor="address" className="block text-sm font-medium text-gray-700">Địa chỉ</label>
          <input
            type="text"
            id="address"
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label htmlFor="image" className="block text-sm font-medium text-gray-700">Hình Ảnh</label>
          <input type="file" id="image" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
        </div>
        <div className="mb-4">
          <label htmlFor="roles" className="block text-sm font-medium text-gray-700">Vai trò</label>
          <select
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
            id="roles"
            value={roles}
            onChange={(e) => setRoles(e.target.value)}
          >
            <option value="admin">Admin</option>
            <option value="customer">Customer</option>
          </select>
        </div>
        <div className="mb-4">
          <label htmlFor="gender" className="block text-sm font-medium text-gray-700">Giới tính</label>
          <select
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
            id="gender"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="1">Nam</option>
            <option value="2">Nữ</option>
          </select>
        </div>
        <div className="mb-4">
          <label htmlFor="status" className="block text-sm font-medium text-gray-700">Trạng thái</label>
          <select
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="1">Hoạt động</option>
            <option value="2">Không hoạt động</option>
          </select>
        </div>
        <div className="mb-4">
          <button
            type="submit"
            className="w-full bg-green-500 text-white rounded px-4 py-2 hover:bg-green-600"
          >
            Lưu
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserEdit;
