import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaRegEdit, FaToggleOff, FaToggleOn } from "react-icons/fa";
import { CiTrash } from "react-icons/ci";
import MenuServices from "../../../services/MenuServices";
import { BiSolidShow } from "react-icons/bi";

const MenuList = () => {
  const [menu, setMenus] = useState([]);
  const [name, setName] = useState("");
  const [table_id, setTableId] = useState(0);
  const [type, setType] = useState("");
  const [status, setStatus] = useState(2);
  const [link, setLink] = useState("");
  const [isLoad, setIsLoad] = useState(false);

  useEffect(() => {
    (async () => {
      const {data} = await MenuServices.index();
      setMenus(data.menus);
      console.log(data.message);
    })();
  }, [isLoad]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    var menuData = new FormData();
    menuData.append("name", name);
    menuData.append("table_id", table_id);
    menuData.append("type", type);
    menuData.append("link", link);
    menuData.append("status", status);
    const result = await MenuServices.insert(menuData);
    if (result.status === true) {
      alert("Success");
      setIsLoad(!isLoad);
    }
  };

  const handleStatus = async (id) => {
    const result = await MenuServices.status(id);
    if (result.status === true) {
      alert("Success");
      setIsLoad(!isLoad);
    }
  };

  const handleDelete = async (id) => {
    const result = await MenuServices.destroy(id);
    if (result.status === true) {
      alert("Success");
      setIsLoad(!isLoad);
    }
  };

  return (
    <>
      <div className="bg-white shadow-md rounded-lg p-5">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Quản Lí Menu</h2>
          <Link to="/" className="text-red-600 hover:text-red-800">
            <CiTrash className="inline-block" />
            Thùng rác
          </Link>
        </div>
        <div className="flex">
          <div className="w-1/3 pr-4">
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="name" className="block mb-1">Tên Menu</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  id="name"
                  className="border rounded w-full p-2"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="link" className="block mb-1">Link</label>
                <input
                  type="text"
                  value={link}
                  onChange={(e) => setLink(e.target.value)}
                  id="link"
                  className="border rounded w-full p-2"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="table_id" className="block mb-1">Table_id</label>
                <select
                  className="border rounded w-full p-2"
                  id="table_id"
                  value={table_id}
                  onChange={(e) => setTableId(e.target.value)}
                >
                  <option value="0">None</option>
                </select>
              </div>
              <div className="mb-4">
                <label htmlFor="type" className="block mb-1">Mô Tả</label>
                <input
                  type="text"
                  id="type"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="border rounded w-full p-2"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="status" className="block mb-1">Trạng Thái</label>
                <select
                  className="border rounded w-full p-2"
                  id="status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="1">Xuất Bản</option>
                  <option value="2">Chưa Xuất Bản</option>
                </select>
              </div>
              <div className="text-right">
                <button type="submit" className="bg-green-600 text-white rounded px-5 py-2">
                  Lưu
                </button>
              </div>
            </form>
          </div>
          <div className="w-2/3">
            <table className="min-w-full border-collapse border border-gray-200">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="border border-gray-300 px-4 py-2">#</th>
                  <th className="border border-gray-300 px-4 py-2">id</th>
                  <th className="border border-gray-300 px-4 py-2">Tên</th>
                  <th className="border border-gray-300 px-4 py-2">Link</th>
                  <th className="border border-gray-300 px-4 py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {menu && menu.length > 0 && menu.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-2 text-center">
                      <input type="checkbox" />
                    </td>
                    <td className="border border-gray-300 px-4 py-2 text-center">{item.id}</td>
                    <td className="border border-gray-300 px-4 py-2">{item.name}</td>
                    <td className="border border-gray-300 px-4 py-2">{item.link}</td>
                    <td className="border border-gray-300 px-4 py-2 text-center">
                      <div className="flex justify-center space-x-2">
                        <button
                          className={`btn btn-sm ${item.status === 1 ? "bg-green-500" : "bg-red-500"} text-white rounded p-1`}
                          onClick={() => handleStatus(item.id)}
                        >
                          {item.status === 1 ? <FaToggleOn /> : <FaToggleOff />}
                        </button>
                        <Link
                          className="bg-blue-500 text-white rounded p-1"
                          to={`/admin/menu/show/${item.id}`}
                        >
                          <BiSolidShow />
                        </Link>
                        <Link
                          to={`/admin/menu/edit/${item.id}`}
                          className="bg-blue-500 text-white rounded p-1"
                        >
                          <FaRegEdit />
                        </Link>
                        <button
                          className="bg-red-500 text-white rounded p-1"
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
    </>
  );
};

export default MenuList;
