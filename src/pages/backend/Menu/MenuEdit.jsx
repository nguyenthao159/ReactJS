import React, { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import MenuServices from "../../../services/MenuServices";

const MenuEdit = () => {
  const [menu, setMenus] = useState([]);
  const [name, setName] = useState("");
  const [table_id, setTableId] = useState(0);
  const [sort_order, setSortOrder] = useState(0);
  const [type, setType] = useState("");
  const [status, setStatus] = useState(2);
  const [link, setLink] = useState("");
  const { id } = useParams();
  const navigator = useNavigate();

  useEffect(() => {
    (async () => {
      const data = await MenuServices.update(id);
      const cate = data.menu;
      setName(cate.name);
      setTableId(cate.table_id);
      setSortOrder(cate.sort_order);
      setType(cate.type);
      setStatus(cate.status);
      setLink(cate.link);
    })();
  }, [id]);

  useEffect(() => {
    (async () => {
      const result = await MenuServices.index();
      setMenus(result.menus);
    })();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const menuData = new FormData();
    menuData.append("name", name);
    menuData.append("table_id", table_id);
    menuData.append("sort_order", sort_order);
    menuData.append("type", type);
    menuData.append("link", link);
    menuData.append("status", status);

    MenuServices.update(id, menuData).then(() => {
      navigator("/admin/menu", { replace: true });
    });
  };

  return (
    <div className="bg-white shadow-md rounded-lg mt-5 p-5">
      <div className="flex justify-between items-center mb-4">
        <strong className="text-lg">Quản Lí Menu</strong>
        <Link
          to="/admin/menu"
          className="bg-red-500 text-white hover:bg-red-600 px-3 py-2 rounded"
        >
          Quay về trang chủ
        </Link>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label htmlFor="name" className="block mb-1">Tên Menu</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              id="name"
              className="border rounded-md w-full p-2"
              required
            />
          </div>
          <div>
            <label htmlFor="link" className="block mb-1">Link</label>
            <input
              type="text"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              id="link"
              className="border rounded-md w-full p-2"
              required
            />
          </div>
          <div>
            <label htmlFor="table_id" className="block mb-1">Bàn</label>
            <input
              type="number"
              value={table_id}
              onChange={(e) => setTableId(e.target.value)}
              id="table_id"
              className="border rounded-md w-full p-2"
            />
          </div>
          <div>
            <label htmlFor="sort_order" className="block mb-1">Sắp Xếp</label>
            <input
              type="number"
              value={sort_order}
              onChange={(e) => setSortOrder(e.target.value)}
              id="sort_order"
              className="border rounded-md w-full p-2"
            />
          </div>
          <div>
            <label htmlFor="type" className="block mb-1">Mô Tả</label>
            <input
              type="text"
              value={type}
              onChange={(e) => setType(e.target.value)}
              id="type"
              className="border rounded-md w-full p-2"
            />
          </div>
          <div>
            <label htmlFor="status" className="block mb-1">Trạng Thái</label>
            <select
              className="border rounded-md w-full p-2"
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="1">Xuất Bản</option>
              <option value="2">Chưa Xuất Bản</option>
            </select>
          </div>
          <div className="text-end">
            <button type="submit" className="bg-green-500 text-white px-5 py-2 rounded hover:bg-green-600">
              Lưu
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default MenuEdit;
