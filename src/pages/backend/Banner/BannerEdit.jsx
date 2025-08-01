import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams, redirect } from "react-router-dom";
import BannerService from "../../../services/BannerServices";

const BannerEdit = () => {
  const [banners, setBanners] = useState([]);
  const [name, setName] = useState("");
  const [link, setLink] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState(2);
  const [position, setPosition] = useState("");
  const { id } = useParams();
  const navigitor = useNavigate();
  useEffect(() => {
    (async () => {
      const data = await BannerService.update(id);
      console.log(data);
      const bann = data.banner;
      console.log(bann);
      setName(bann.name);  
      setLink(bann.link);
      setDescription(bann.description);
      setStatus(bann.status);
      setPosition(bann.position);
    })();
  }, [id]);
  useEffect(() => {
    (async () => {
      const data  = await BannerService.index();
      console.log(data.banners);
      setBanners(data.banners);
    })();
  }, []);

  const handleSubmit = (e) => {
    const file_image = document.getElementById("image");
    let image = "";
    if (file_image.files.length > 0) {
      image = file_image.files[0];
    }
    e.preventDefault();
    var banner = new FormData();
    banner.append("name", name);
    banner.append("link", link);
    banner.append("position", position);
    banner.append("description", description);
    banner.append("status", status);
    banner.append("image", image);
    BannerService.update(id, banner).then(function (data) {
      navigitor("/admin/banner", { replace: true });
    });
    return redirect("/banner");
  };

  return (
    <div className="card border rounded-lg shadow-lg">
  <div className="card-header p-4 bg-gray-100">
    <div className="flex justify-between items-center">
      <div className="text-lg font-bold">
        <strong>Quản lý Banner</strong>
      </div>
      <div>
        <Link to="/admin/banner" className="btn btn-sm bg-red-500 text-white px-4 py-2 rounded">
          Quay về trang chủ
        </Link>
      </div>
    </div>
  </div>
  <div className="card-body p-6">
    <div className="flex">
      <div className="w-1/4">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Tên Banner</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              id="name"
              className="form-input mt-1 block w-full p-2 border border-gray-300 rounded"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="link" className="block text-sm font-medium text-gray-700">Đường dẫn</label>
            <input
              type="text"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              id="link"
              className="form-input mt-1 block w-full p-2 border border-gray-300 rounded"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="position" className="block text-sm font-medium text-gray-700">Vị trí</label>
            <input
              type="text"
              id="position"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              className="form-input mt-1 block w-full p-2 border border-gray-300 rounded"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Mô tả</label>
            <input
              type="text"
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="form-input mt-1 block w-full p-2 border border-gray-300 rounded"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="image" className="block text-sm font-medium text-gray-700">Hình Ảnh</label>
            <input type="file" id="image" className="form-input mt-1 block w-full p-2 border border-gray-300 rounded" />
          </div>
          <div className="mb-4">
            <label htmlFor="status" className="block text-sm font-medium text-gray-700">Trạng thái</label>
            <select
              className="form-select mt-1 block w-full p-2 border border-gray-300 rounded"
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="1">Xuất Bản</option>
              <option value="2">Chưa Xuất Bản</option>
            </select>
          </div>
          <div className="text-right">
            <button type="submit" className="bg-green-500 text-white px-6 py-2 rounded">
              Lưu
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</div>

  );
};

export default BannerEdit;
