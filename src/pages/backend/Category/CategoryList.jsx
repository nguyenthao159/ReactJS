import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CategoryService from "../../../services/CategoryServices";
import { FaEdit, FaToggleOff, FaToggleOn, FaTrash } from "react-icons/fa";
import { BiSolidShow } from "react-icons/bi";
import { imageURL } from "../../../constants";
const CategoryList = () => {
  const [categories, setCategories] = useState([]);
  const [isLoad, setIsLoad] = useState(false);
  const [name, setName] = useState("");
  const [parent_id, setParentId] = useState(0);
  const [sort_order, setSortOrder] = useState(0);
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState(2);

  useEffect(() => {
    (async () => {
      const {data} = await CategoryService.index();
      console.log(data);
      setCategories(data.categorys);
      console.log(data.message);
    })();
  }, [isLoad]);

  const handleSubmit = async (e) => {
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
    const result = await CategoryService.insert(category);
    if (result.status === true) {
      alert("Thành công");
      setIsLoad(!isLoad);
    }
  };

  const handleStatus = async (id) => {
    const result = await CategoryService.status(id);
    if (result.status === true) {
      alert("Thành công");
      setIsLoad(!isLoad);
    }
  };

  const handleDelete = async (id) => {
    const result = await CategoryService.destroy(id);
    if (result.status === true) {
      alert("Thành công");
      setIsLoad(!isLoad);
    }
  };

  return (
    <div className="p-5 bg-white shadow rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Quản Lí Danh Mục</h2>
        <Link to="/" className="btn btn-danger flex items-center space-x-1">
          <FaTrash />
          <span>Thùng rác</span>
        </Link>
      </div>
      <div className="flex">
        <div className="w-1/3 p-4 border rounded-lg bg-gray-100">
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700"
              >
                Tên Danh Mục
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                id="name"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="parent_id"
                className="block text-sm font-medium text-gray-700"
              >
                Cấp Cha
              </label>
              <select
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                id="parent_id"
                value={parent_id}
                onChange={(e) => setParentId(e.target.value)}
              >
                <option value="0">None</option>
                {categories &&
                  categories.length > 0 &&
                  categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
              </select>
            </div>
            <div className="mb-4">
              <label
                htmlFor="sort_order"
                className="block text-sm font-medium text-gray-700"
              >
                Sắp Xếp
              </label>
              <select
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                id="sort_order"
                value={sort_order}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="0">Chọn Vị Trí</option>
                {categories &&
                  categories.length > 0 &&
                  categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      Sau: {category.name}
                    </option>
                  ))}
              </select>
            </div>
            <div className="mb-4">
              <label
                htmlFor="description"
                className="block text-sm font-medium text-gray-700"
              >
                Mô Tả
              </label>
              <input
                type="text"
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="image"
                className="block text-sm font-medium text-gray-700"
              >
                Hình Ảnh
              </label>
              <input
                type="file"
                id="image"
                className="mt-1 block w-full border border-gray-300 rounded-md"
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="status"
                className="block text-sm font-medium text-gray-700"
              >
                Trạng Thái
              </label>
              <select
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="1">Xuất Bản</option>
                <option value="2">Chưa Xuất Bản</option>
              </select>
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="btn btn-success px-5 py-2 rounded-md bg-green-600 text-white"
              >
                Lưu
              </button>
            </div>
          </form>
        </div>
        <div className="w-2/3 p-4 border rounded-lg bg-gray-50">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-500">
                  #
                </th>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-500">
                  Hình ảnh
                </th>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-500">
                  Tên danh mục
                </th>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-500">
                  Slug
                </th>
                <th className="px-3 py-2 text-center text-sm font-medium text-gray-500">
                  Chức Năng
                </th>
                <th className="px-3 py-2 text-center text-sm font-medium text-gray-500">
                  ID
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {categories &&
                categories.length > 0 &&
                categories.map((category) => (
                  <tr key={category.id}>
                    <td className="px-3 py-2">
                      <input type="checkbox" />
                    </td>
                    <td className="px-3 py-2">
                      <img
                        className="w-16 h-16 object-cover"
                        src={imageURL+`/categorys/${category.image}`}
                        alt={category.image}
                      />
                    </td>
                    <td className="px-3 py-2">{category.name}</td>
                    <td className="px-3 py-2">{category.slug}</td>
                    <td className="px-2 py-2 text-center ">
                    <div className="flex justify-center gap-1">
                      <Link
                        className="bg-blue-500 text-white font-medium py-1 px-1 rounded mr-1 hover:bg-blue-600"
                        to={`/admin/category/edit/${category.id}`}
                      >
                        <FaEdit />
                      </Link>
                      <button
                        className="bg-red-500 text-white text-sm font-medium py-1 px-1 rounded mr-1 hover:bg-red-600"
                        onClick={() => handleDelete(category.id)}
                      >
                        <FaTrash />
                      </button>
                      <button
                        className={`text-sm font-medium py-1 px-1 rounded mr-1 ${
                          category.status === 1
                            ? "bg-green-500 text-white hover:bg-green-600"
                            : "bg-red-500 text-white hover:bg-red-600"
                        }`}
                        onClick={() => handleStatus(category.id)}
                      >
                        {category.status === 1 ? (
                          <FaToggleOn />
                        ) : (
                          <FaToggleOff />
                        )}
                      </button>
                      <Link
                        className="bg-blue-500 text-white text-sm font-medium py-1 px-2 rounded hover:bg-blue-600"
                        to={`/admin/category/show/${category.id}`}
                      >
                        <BiSolidShow />
                      </Link>
                      </div>
                    </td>

                    <td className="px-1 py-1 text-center">{category.id}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CategoryList;
