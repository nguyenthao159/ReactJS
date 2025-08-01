import { Link } from "react-router-dom";
import { FaRegEdit, FaToggleOff, FaToggleOn, FaTrash } from "react-icons/fa";
import { CiTrash } from "react-icons/ci";
import { BiSolidShow } from "react-icons/bi";
import { useEffect, useState } from "react";
import BrandServices from "../../../services/BrandServices";
import { imageURL } from "../../../constants";
const BrandList = () => {
  const [brand, setBrand] = useState([]);
  const [isLoad, setIsLoad] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState(2);
  const [sort_order, setSortOrder] = useState(0);
  useEffect(() => {
    (async () => {
      const {data}  = await BrandServices.index();
      setBrand(data.brands);
    })();
  }, [isLoad]);
  console.log(brand);
  // ham
  const handleSubmit = async (e) => {
    e.preventDefault();

    const file_image = document.getElementById("image");
    let image = "";
    if (file_image.files.length > 0) {
      image = file_image.files[0];
    }
    var brand = new FormData();
    brand.append("name", name);
    brand.append("sort_order", sort_order);
    brand.append("description", description);
    brand.append("image", image);
    brand.append("status", status);
    const result = await BrandServices.insert(brand);
    console.log(result);
    if (result.status === true) {
      alert("Thanh cong");
      setIsLoad(!isLoad);
    }
  };
  const handleStatus = async (id) => {
    const result = await BrandServices.status(id);
    if (result.status === true) {
      alert("Thanh cong");
      setIsLoad(!isLoad);
    }
  };
  const handleDelete = async (id) => {
    const result = await BrandServices.destroy(id);
    if (result.status === true) {
      alert("Thanh cong");
      setIsLoad(!isLoad);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <div className="bg-white shadow-md rounded-lg p-6">
        <div className="flex justify-between mb-4">
          <h2 className="text-lg font-bold">Quản Lí Thương Hiệu</h2>
          <Link to="/" className="flex brands-center text-red-600">
            <FaTrash className="mr-2" />
            Thùng rác
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <form className="bg-gray-100 p-4 rounded-lg shadow" onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="image" className="block mb-1 font-medium">Hình ảnh</label>
              <input type="file" id="image" className="form-input w-full" />
            </div>
            <div className="mb-4">
              <label htmlFor="name" className="block mb-1 font-medium">
                Tên Thuong hieu
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                id="name"
                className="form-input w-full"
              />
            </div>
            <select
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                id="sort_order"
                value={sort_order}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="0">Chọn Vị Trí</option>
                {brand &&
                  brand.length > 0 &&
                  brand.map((brand) => (
                    <option key={brand.id} value={brand.id}>
                      Sau: {brand.name}
                    </option>
                  ))}
              </select>
            <div className="mb-4">
              <label htmlFor="description" className="block mb-1 font-medium">
                Mô Tả
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                id="description"
                className="form-input w-full"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="status" className="block mb-1 font-medium">Trạng thái</label>
              <select
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="form-select w-full"
              >
                <option value="1">Xuất Bản</option>
                <option value="2">Chưa Xuất Bản</option>
              </select>
            </div>
            <div className="text-end">
              <button type="submit" className="btn btn-success w-full">Lưu</button>
            </div>
          </form>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200">
            <thead>
              <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
                <th className="py-3 px-4 text-center">#</th>
                <th className="py-3 px-4 text-center">ID</th>
                <th className="py-3 px-4 text-center">Hình ảnh</th>
                <th className="py-3 px-4">Tên thương hiệu</th>
                <th className="py-3 px-4">Slug</th>
                <th className="py-3 px-4">Mô tả</th>
                <th className="py-3 px-4 text-center">Hành động</th>
              </tr>
            </thead>
            <tbody className="text-gray-600 text-sm font-light">
              {brand &&
                brand.length > 0 &&
                brand.map((brand,index) => {
                  var jsxStatus = "";
                  if (brand.status === 1) {
                    jsxStatus = (
                      <button
                        className={`py-1 px-2 rounded-md bg-green-500 text-white`}
                        onClick={(id) => handleStatus(brand.id)}
                      >
                        <FaToggleOn />
                      </button>
                    );
                  } else {
                    jsxStatus = (
                      <button
                        className={`py-1 px-2 rounded-md bg-red-500 text-white`}
                        onClick={(id) => handleStatus(brand.id)}
                      >
                        <FaToggleOff />
                      </button>
                    );
                  }
                  return (
                  <tr key={index} className="border-b border-gray-200 hover:bg-gray-100">
                    <td className="py-2 px-4 text-center">
                      <input type="checkbox" />
                    </td>
                    <td className="py-2 px-4 text-center">{brand.id}</td>
                    <td className="py-2 px-4">
                      <img className="h-16 w-16 object-cover" src={imageURL+`/brands/${brand.image}`} alt={brand.image} />
                    </td>
                    <td className="py-2 px-4">{brand.name}</td>
                    <td className="py-2 px-4">{brand.slug}</td>
                    <td className="py-2 px-4">{brand.description}</td>
                    <td className="py-2 px-4 text-center">
                      <div className="flex justify-center gap-2">
                       {jsxStatus}
                        <Link className="btn btn-info" to={`/admin/brand/show/${brand.id}`}>
                          <BiSolidShow />
                        </Link>
                        <Link className="btn btn-info" to={`/admin/brand/edit/${brand.id}`}>
                          <FaRegEdit />
                        </Link>
                        <button className="btn btn-danger" onClick={(id) => handleDelete(brand.id)}>
                          <CiTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BrandList;
