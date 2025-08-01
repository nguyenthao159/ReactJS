import React, { useEffect, useState } from "react";
import ProductService from "../../../services/ProductServices";
import CategoryService from "../../../services/CategoryServices";
import BrandService from "../../../services/BrandServices";
import { Link, useNavigate, useParams } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";

const ProductEdit = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [description, setDescription] = useState("");
  const [category_id, setCategoryId] = useState("");
  const [status, setStatus] = useState(2);
  const [brand_id, setBrandId] = useState(0);
  const [content, setContent] = useState("");
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [images, setImages] = useState([]);
  useEffect(() => {
    (async () => {
      const cateList = await CategoryService.index();
      const brandList = await BrandService.index();
      setCategories(cateList.categorys);
      setBrands(brandList.brands);
    })();
  }, []);

  useEffect(() => {
    (async () => {
      const  product  = await ProductService.update(id);
      setBrandId(product.brand_id);
      setCategoryId(product.category_id);
      setDescription(product.description);
      setContent(product.content);
      setName(product.name);
      setPrice(product.price);
      setStatus(product.status);
    })();
  }, [id]);

  const handleSubmit = async(e) => {
    e.preventDefault();
    if (images.length === 0) {
      alert('Vui lòng chọn ít nhất một hình ảnh.');
      return;
    }

    var product = new FormData();
    product.append("name", name);
    product.append("price", price);
    product.append("brand_id", brand_id);
    product.append("category_id", category_id);
    product.append("content", content);
    product.append("description", description);
    product.append("status", status);
    const inputThumbnail=document.getElementById("thumbnail");
    const thumbnailFile=inputThumbnail.files;
    if(thumbnailFile.length > 0) {
      for(let i=0; i<thumbnailFile.length;i++)
        product.append("thumbnail[]", thumbnailFile[i])
    }
    try {
      const response = await ProductService.insert(product);
      if (response.status) {
        alert('Thêm sản phẩm thành công');
        navigate('/admin/product');
      } else {
        alert('Có lỗi xảy ra: ' + response.data.message);
      }
    } catch (error) {
      console.error('Lỗi xảy ra:', error.response.data.message);
      alert('Lỗi: ' + error.response.data.message);
    }
  };
  const handleImageChange = (e) => {
    const selectedFiles = e.target.files;
    setImages([...selectedFiles]);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Chỉnh sửa sản phẩm</h2>
        <Link to="/admin/product" className="text-blue-500 hover:underline">
          <IoArrowBack className="inline-block mr-1" />
          Quay lại
        </Link>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block mb-1 font-medium">
              Tên
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>
          <div>
            <label htmlFor="description" className="block mb-1 font-medium">
              Mô tả
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>
          <div>
            <label htmlFor="content" className="block mb-1 font-medium">
              Chi tiết
            </label>
            <input
              type="text"
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>
          <div>
          <label htmlFor="thumbnail" className="block font-semibold text-gray-700">Hình ảnh</label>
              <input
                type="file" 
                id="thumbnail"
                multiple
                onChange={handleImageChange}
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                accept="image/*"
                required
              />
              </div>
          <div>
            <label htmlFor="category_id" className="block mb-1 font-medium">
              Danh mục
            </label>
            <select
              name="category_id"
              id="category_id"
              value={category_id}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              required
            >
              <option value="0">None</option>
              {categories &&
                categories.length > 0 &&
                categories.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
            </select>
          </div>
          <div>
            <label htmlFor="brand_id" className="block mb-1 font-medium">
              Thương hiệu
            </label>
            <select
              name="brand_id"
              id="brand_id"
              value={brand_id}
              onChange={(e) => setBrandId(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              required
            >
              <option value="0">None</option>
              {brands &&
                brands.length > 0 &&
                brands.map((item) =>(
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
            </select>
          </div>
          <div>
            <label htmlFor="price" className="block mb-1 font-medium">
              Giá
            </label>
            <input
              type="number"
              id="price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>
          <div>
            <label htmlFor="status" className="block mb-1 font-medium">
              Trạng thái
            </label>
            <select
              name="status"
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              required
            >
              <option value="1">Xuất bản</option>
              <option value="2">Chưa xuất bản</option>
            </select>
          </div>
        </div>
        <div className="mt-4">
          <button
            type="submit"
            className="bg-blue-500 text-white font-semibold py-2 px-4 rounded hover:bg-blue-600"
          >
            Cập nhật
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductEdit;
