import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import CategoryServices from "../../../services/CategoryServices";

const CategoryEdit = () => {
  const [categorys, setCategorys] = useState([]);
  const [name, setName] = useState("");
  const [parent_id, setParentId] = useState(0);
  const [sort_order, setSortOrder] = useState(0);
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState(2);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const data = await CategoryServices.update(id);
      const cate = data.category;
      setName(cate.name);
      setParentId(cate.parent_id);
      setSortOrder(cate.sort_order);
      setDescription(cate.description);
      setStatus(cate.status);
    })();
  }, [id]);

  useEffect(() => {
    (async () => {
      const data = await CategoryServices.index();
      setCategorys(data.categorys);
    })();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const file_image = document.getElementById("image");
    let image = "";
    if (file_image.files.length > 0) {
      image = file_image.files[0];
    }
    var category = new FormData();
    category.append("name", name);
    category.append("parent_id", parent_id);
    category.append("sort_order", sort_order);
    category.append("description", description);
    category.append("image", image);
    category.append("status", status);
    CategoryServices.update(id, category).then(function () {
      navigate("/admin/category", { replace: true });
    });
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-md rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold">Quản Lí Danh Mục</h1>
        <Link to="/admin/category" className="btn btn-sm btn-danger">
          Quay ve trang chu
        </Link>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">Tên Danh Mục</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            id="name"
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring focus:ring-blue-500"
          />
        </div>
        <div>
          <label htmlFor="parent_id" className="block text-sm font-medium text-gray-700">Cấp Cha</label>
          <select
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring focus:ring-blue-500"
            id="parent_id"
            value={parent_id}
            onChange={(e) => setParentId(e.target.value)}
          >
            <option value="0">None</option>
            {categorys && categorys.length > 0 && categorys.map((cat, index) => (
              <option key={index} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="sort_order" className="block text-sm font-medium text-gray-700">Sắp Xếp</label>
          <select
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring focus:ring-blue-500"
            id="sort_order"
            value={sort_order}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="0">Chọn Vị Trí</option>
            {categorys && categorys.length > 0 && categorys.map((cat, index) => (
              <option key={cat.sort_order + 1} value={cat.id}>Sau: {cat.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">Mô Tả</label>
          <input
            type="text"
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring focus:ring-blue-500"
          />
        </div>
        <div>
          <label htmlFor="image" className="block text-sm font-medium text-gray-700">Hình Ảnh</label>
          <input type="file" id="image" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
        </div>
        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-700">Trạng Thái</label>
          <select
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring focus:ring-blue-500"
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="1">Xuất Bản</option>
            <option value="2">Chưa Xuất Bản</option>
          </select>
        </div>
        <div className="text-right">
          <button type="submit" className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600">
            Lưu
          </button>
        </div>
      </form>
    </div>
  );
};

export default CategoryEdit;
