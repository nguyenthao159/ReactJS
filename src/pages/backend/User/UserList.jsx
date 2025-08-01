import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaRegEdit, FaToggleOff, FaToggleOn, FaTrash } from "react-icons/fa";
import { CiTrash } from "react-icons/ci";
import UserServices from "../../../services/UserServices";
import { BiSolidShow } from "react-icons/bi";
import { imageURL } from "../../../constants";
const UserList = () => {
  const [user, setUsers] = useState([]);
  const [isLoad, setIsLoad] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [fullname, setFullname] = useState("");
  const [password, setPassword] = useState("");
  const [address, setAddress] = useState("");
  const [roles, setRoles] = useState("customer");
  const [status, setStatus] = useState(2);
  const [gender, setGender] = useState(1);

  useEffect(() => {
    (async () => {
      const { data } = await UserServices.index();
      setUsers(data.users);
      console.log(data.message);
    })();
  }, [isLoad]);

  const handleSave = async (e) => {
    e.preventDefault();
    const file_image = document.getElementById("image");
    let image = "";
    if (file_image.files.length > 0) {
      image = file_image.files[0];
    }
    var userData = new FormData();
    userData.append("name", name);
    userData.append("email", email);
    userData.append("phone", phone);
    userData.append("fullname", fullname);
    userData.append("password", password);
    userData.append("address", address);
    userData.append("roles", roles);
    userData.append("image", image);
    userData.append("status", status);
    userData.append("gender", gender);
    try {
      const result = await UserServices.insert(user);

      if (result && result.status) {
        alert("user được lưu thành công!");
        setIsLoad(!isLoad); // Trigger a reload
        setName("");
        setEmail("");
        setAddress("");
        setFullname("");
        setGender(1);
        setPassword("");
        setPhone("");
        setRoles("");
        setStatus(2);

      } else {
        alert("Lưu user thất bại. Vui lòng kiểm tra lại dữ liệu.");
      }
    } catch (error) {
      console.error("Error saving user:", error);
      alert("Có lỗi xảy ra khi lưu user.");
    }
  };

  const handleStatus = async (id) => {
    const result = await UserServices.status(id);
    if (result.status === true) {
      alert("Thành công");
      setIsLoad(!isLoad);
    }
  };

  const handleDelete = async (id) => {
    const result = await UserServices.destroy(id);
    if (result.status === true) {
      alert("Thành công");
      setIsLoad(!isLoad);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white shadow-lg rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Quản Lí Người Dùng</h2>
        <Link className="btn btn-danger flex items-center" to={"/"}>
          Trash <FaTrash className="ml-2" />
        </Link>
      </div>
      <div className="flex">
        <div className="w-1/3 pr-4">
          <form className="bg-gray-100 p-4 rounded-lg">
            <div className="mb-3">
              <label htmlFor="name" className="block mb-1">
                Tên
              </label>
              <input
                type="text"
                id="name"
                className="w-full p-2 border rounded"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="block mb-1">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full p-2 border rounded"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="phone" className="block mb-1">
                Số điện thoại
              </label>
              <input
                type="text"
                id="phone"
                className="w-full p-2 border rounded"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="fullname" className="block mb-1">
                Tên người dùng
              </label>
              <input
                type="text"
                id="fullname"
                className="w-full p-2 border rounded"
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="block mb-1">
                Mật khẩu
              </label>
              <input
                type="password"
                id="password"
                className="w-full p-2 border rounded"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="address" className="block mb-1">
                Địa chỉ
              </label>
              <input
                type="text"
                id="address"
                className="w-full p-2 border rounded"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="image" className="block mb-1">
                Hình Ảnh
              </label>
              <input
                type="file"
                id="image"
                className="w-full p-2 border rounded"
              />
            </div>
            <div className="mb-3">
              <label htmlFor="roles" className="block mb-1">
                Vai trò
              </label>
              <select
                className="w-full p-2 border rounded"
                id="roles"
                value={roles}
                onChange={(e) => setRoles(e.target.value)}
              >
                <option value="admin">Admin</option>
                <option value="custom">Custom</option>
              </select>
            </div>
            <div className="mb-3">
              <label htmlFor="gender" className="block mb-1">
                Giới tính
              </label>
              <select
                className="w-full p-2 border rounded"
                id="gender"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="1">Nam</option>
                <option value="2">Nữ</option>
              </select>
            </div>
            <div className="mb-3">
              <label htmlFor="status" className="block mb-1">
                Trạng thái
              </label>
              <select
                className="w-full p-2 border rounded"
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="1">Hoạt động</option>
                <option value="2">Không hoạt động</option>
              </select>
            </div>
            <div className="mb-3">
              <button
                type="button"
                className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
                onClick={handleSave}
              >
                Lưu
              </button>
            </div>
          </form>
        </div>
        <div className="w-2/3 pl-4">
          <table className="min-w-full border-collapse border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-center">
                  #
                </th>
                <th className="border border-gray-300 px-4 py-2 text-center">
                  ID
                </th>
                <th className="border border-gray-300 px-4 py-2">Ảnh</th>
                <th className="border border-gray-300 px-4 py-2">Tên</th>
                <th className="border border-gray-300 px-4 py-2">fullname</th>
                <th className="border border-gray-300 px-4 py-2">Mật khẩu</th>
                <th className="border border-gray-300 px-4 py-2">Email</th>
                <th className="border border-gray-300 px-4 py-2">
                  Số điện thoại
                </th>
                <th className="border border-gray-300 px-4 py-2">Địa chỉ</th>
                <th className="border border-gray-300 px-4 py-2 text-center">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody>
              {user &&
                user.length > 0 &&
                user.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-2 text-center">
                      <input type="checkbox" />
                    </td>
                    <td className="border border-gray-300 px-4 py-2 text-center">
                      {item.id}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      <img
                        className="img-fluid w-16 h-16 object-cover rounded"
                        src={imageURL+"/users/" + item.thumbnail}
                        alt={item.thumbnail}
                      />
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {item.name}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {item.fullname}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {item.password}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {item.email}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {item.phone}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {item.address}
                    </td>
                    <td className="border border-gray-300 px-4 py-2 text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          className={`btn btn-sm ${
                            item.status === 1 ? "bg-green-500" : "bg-red-500"
                          } text-white rounded px-2`}
                          onClick={() => handleStatus(item.id)}
                        >
                          {item.status === 1 ? <FaToggleOn /> : <FaToggleOff />}
                        </button>

                        <Link
                          className="inline-flex items-center justify-center bg-blue-500 text-white rounded px-2 py-1 text-sm hover:bg-blue-600"
                          to={`/admin/user/show/${item.id}`}
                        >
                          <BiSolidShow />
                        </Link>

                        <Link
                          to={`/admin/user/edit/${item.id}`}
                          className="inline-flex items-center justify-center bg-blue-500 text-white rounded px-2 py-1 text-sm hover:bg-blue-600"
                        >
                          <FaRegEdit />
                        </Link>

                        <button
                          className="inline-flex items-center justify-center bg-red-500 text-white rounded px-2 py-1 text-sm hover:bg-red-600"
                          onClick={() => handleDelete(item.id)}
                        >
                          <CiTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserList;
