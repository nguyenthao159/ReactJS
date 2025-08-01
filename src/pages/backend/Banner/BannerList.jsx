import React, { useEffect, useState } from "react";
import { BiSolidShow } from "react-icons/bi";
import { CiTrash } from "react-icons/ci";
import { FaRegEdit, FaToggleOff, FaToggleOn, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";
import BannerServices from "../../../services/BannerServices";
import { imageURL } from "../../../constants";
const BannerList = () => {
  const [banners, setBanners] = useState([]);
  const [isLoad, setIsLoad] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState(2);
  const [link, setLink] = useState("");
  const [sortOrder, setSortOrder] = useState(0);
  const [position, setPosition] = useState("");
  const [image, setImage] = useState(null);
  useEffect(() => {
    (async () => {
    const data = await BannerServices.index();
      setBanners(data.banners);
    })();
  }, [isLoad]);
  console.log(banners);
  // ham
  const handleSubmit = async (e) => {
    e.preventDefault();
    var banner = new FormData();
    banner.append("name", name);
    banner.append("position", position);
    banner.append("description", description);
    banner.append("sort_order", parseInt(sortOrder));
    if (image) {
      banner.append("image", image);
    }
    banner.append("link", link);
    banner.append("status", status);
    try {
      const result = await BannerServices.insert(banner);

      if (result && result.status) {
        alert("Banner được lưu thành công!");
        setIsLoad(!isLoad); // Trigger a reload
        setName("");
        setDescription("");
        setStatus(2);
        setLink("");
        setPosition("");
        setSortOrder(0);
        setImage(null);
      } else {
        alert("Lưu banner thất bại. Vui lòng kiểm tra lại dữ liệu.");
      }
    } catch (error) {
      console.error("Error saving banner:", error);
      alert("Có lỗi xảy ra khi lưu banner.");
    }

  };
  const handleStatus = async (id) => {
    const result = await BannerServices.status(id);
    if (result.status === true) {
      alert("Thanh cong");
      setIsLoad(!isLoad);
    }
  };
  const handleDelete = async (id) => {
    const result = await BannerServices.destroy(id);
    if (result.status === true) {
      alert("Thanh cong");
      setIsLoad(!isLoad);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <div className="bg-white shadow-md rounded-lg p-6">
        <div className="flex justify-between mb-4">
          <h2 className="text-lg font-bold">Quản Lí Banner</h2>
          <Link to="/" className="btn btn-danger flex items-center">
            <FaTrash className="mr-2" />
            Thùng rác
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <form
            onSubmit={handleSubmit}
            className="bg-gray-100 p-4 rounded-lg shadow"
          >
            <div className="mb-4">
              <label htmlFor="name" className="block mb-1 font-medium">
                Tên banner
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                id="name"
                className="form-input w-full"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="link" className="block mb-1 font-medium">
                Link
              </label>
              <input
                type="text"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                id="link"
                className="form-input w-full"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="position" className="block mb-1 font-medium">
                Vị trí
              </label>
              <input
                type="text"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                id="position"
                className="form-input w-full"
              />
            </div>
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
            <label htmlFor="image" className="block mb-1 font-medium">Hình ảnh</label>
            <input
              type="file"
              id="image"
              onChange={(e) => setImage(e.target.files[0])}
              className="form-input w-full"
            />
            </div>
            <div className="mb-4">
              <label htmlFor="status" className="block mb-1 font-medium">
                Trạng Thái
              </label>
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
              <button
                type="submit"
                className="btn btn-success w-full bg-gray-300 text-black"
              >
                Lưu
              </button>
            </div>
          </form>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200">
            <thead>
              <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
                <th className="py-3 px-4 text-center">#</th>
                <th className="py-3 px-4 text-center">ID</th>
                <th className="py-3 px-4 text-center">Ảnh</th>
                <th className="py-3 px-4">Tên banner</th>
                <th className="py-3 px-4">Link</th>
                <th className="py-3 px-4">Vị trí</th>
                <th className="py-3 px-4">Mô Tả</th>
                <th className="py-3 px-4 text-center">Hành động</th>
              </tr>
            </thead>
            <tbody className="text-gray-600 text-sm font-light">
              {banners &&
                banners.length > 0 &&
                banners.map((banner, index) => {
                  var jsxStatus = "";
                  if (banner.status === 1) {
                    jsxStatus = (
                      <button
                        className={`py-1 px-2 rounded-md bg-green-500 text-white`}
                        onClick={(id) => handleStatus(banner.id)}
                      >
                        <FaToggleOn />
                      </button>
                    );
                  } else {
                    jsxStatus = (
                      <button
                        className={`py-1 px-2 rounded-md bg-red-500 text-white`}
                        onClick={(id) => handleStatus(banner.id)}
                      >
                        <FaToggleOff />
                      </button>
                    );
                  }
                  return (
                    <tr
                      key={index}
                      className="border-b border-gray-200 hover:bg-gray-100"
                    >
                      <td className="py-2 px-4 text-center">
                        <input type="checkbox" />
                      </td>
                      <td className="py-2 px-4 text-center">{banner.id}</td>
                      <td className="py-2 px-4">
                        <img
                          className="h-16 w-16 object-cover"
                          src={imageURL + `/banners/${banner.image}`}
                          alt={banner.image}
                        />
                      </td>
                      <td className="py-2 px-4">{banner.name}</td>
                      <td className="py-2 px-4">{banner.link}</td>
                      <td className="py-2 px-4">{banner.position}</td>
                      <td className="py-2 px-4">{banner.description}</td>
                      <td className="py-2 px-4 text-center">
                        <div className="flex justify-center gap-2">
                          {jsxStatus}
                          <Link
                            className="btn btn-info"
                            to={`/admin/banner/show/${banner.id}`}
                          >
                            <BiSolidShow />
                          </Link>
                          <Link
                            className="btn btn-info"
                            to={`/admin/banner/edit/${banner.id}`}
                          >
                            <FaRegEdit />
                          </Link>
                          <button
                            className="btn btn-danger"
                            onClick={(id) => handleDelete(banner.id)}
                          >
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

export default BannerList;
