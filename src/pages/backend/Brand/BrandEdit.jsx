import React, { useEffect  } from "react";
import { useState } from "react";
import { Link,useParams, useNavigate,redirect} from "react-router-dom";
import BrandServices from "../../../services/BrandServices";

const BrandEdit = () => {
  const [brand, setBrand] = useState()
  const [name, setName] = useState("");
  const [sort_order, setSortOrder] = useState(0);
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState(2);
  // ham
  const { id } = useParams();
  const navigitor = useNavigate();
  useEffect(()=>{
    (async ()=> {
      const brand = await BrandServices.update(id);
      setName(brand.name);
      setStatus(brand.status);
      setSortOrder(brand.sort_order);
      setDescription(brand.description);
    })();
  },[id]);
  useEffect(() => {
    (async()=>{
      const data = await BrandServices.index();
      setBrand(data.brands);
    })();
  }, []);
  const handLeSubmit = (e) => {
    e.preventDefault();
    //luu vao co so du lieu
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
    BrandServices.update(id,brand).then(function (result) {
      navigitor("/admin/brand", { replace: true });
    });
    return redirect("/brand");
  };
  return (
    <>
    <div className="card border rounded-lg shadow-lg">
  <div className="card-header p-4 bg-gray-100">
    <div className="flex justify-between items-center">
      <div className="text-lg font-bold">
        <strong>Quản lý Thương Hiệu</strong>
      </div>
      <div>
        <Link to="/admin/brand" className="btn btn-sm bg-red-500 text-white px-4 py-2 rounded">
          Quay về trang chủ
        </Link>
      </div>
    </div>
  </div>
  <div className="row">
    <div className="col-md-9">
      <form onSubmit={handLeSubmit}>
        <div className="mb-4">
          <label htmlFor="image" className="block text-sm font-medium text-gray-700">Hình ảnh</label>
          <input type="file" id="image" className="form-input mt-1 block w-full p-2 border border-gray-300 rounded" />
        </div>
        <div className="mb-4">
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">Tên thương hiệu</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            id="name"
            className="form-input mt-1 block w-full p-2 border border-gray-300 rounded"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="sort_order" className="block text-sm font-medium text-gray-700">Sắp xếp</label>
          <select
            className="form-select mt-1 block w-full p-2 border border-gray-300 rounded"
            id="sort_order"
            value={sort_order}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="0">Chọn vị trí</option>
            {brand &&
              brand.length > 0 &&
              brand.map((cat, index) => (
                <option key={cat.sort_order + 1} value={cat.id}>
                  Sau: {cat.name}
                </option>
              ))}
          </select>
        </div>
        <div className="mb-4">
          <label htmlFor="desciption" className="block text-sm font-medium text-gray-700">Mô tả</label>
          <textarea
            id="desciption"
            className="form-textarea mt-1 block w-full p-2 border border-gray-300 rounded"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>
        <div className="mb-4">
          <label htmlFor="status" className="block text-sm font-medium text-gray-700">Trạng thái</label>
          <select
            className="form-select mt-1 block w-full p-2 border border-gray-300 rounded"
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="1">Xuất bản</option>
            <option value="2">Chưa xuất bản</option>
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

    </>
  );
};

export default BrandEdit;
