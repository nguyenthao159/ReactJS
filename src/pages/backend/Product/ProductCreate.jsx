import React, { useEffect, useState } from "react"; 
import ProductService from "../../../services/ProductServices";
import CategoryService from "../../../services/CategoryServices";
import BrandService from "../../../services/BrandServices";
import { Link, useNavigate } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";

const ProductCreate = () => {
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [price, setPrice] = useState(0); 
  const [images, setImages] = useState([]); 
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState(''); 
  const [brandId, setBrandId] = useState(''); 
  const [status, setStatus] = useState(1); 
  const [content, setContent] = useState(''); 
  const [categories, setCategories] = useState([]); 
  const [brands, setBrands] = useState([]); 
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategoriesAndBrands = async () => {
      try {
        const categoryResponse = await CategoryService.index();
        const brandResponse = await BrandService.index(); 
        setCategories(categoryResponse.categorys);
        setBrands(brandResponse.brands);
        console.log('categoryResponse:', categoryResponse);
      } catch (error) {
        console.error('Error fetching categories and brands:', error);
      }
    };
    fetchCategoriesAndBrands();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (images.length === 0) {
      alert('Vui lòng chọn ít nhất một hình ảnh.');
      return;
    }

    const formData = new FormData();
    formData.append('name', name);
    formData.append('slug', slug);
    formData.append('pricebuy', price); // Sử dụng pricebuy thay vì price
    formData.append('description', description);
    formData.append('category_id', categoryId);
    formData.append('brand_id', brandId);
    formData.append('status', status);
    formData.append('content', content);

    images.forEach((image) => {
      formData.append('thumbnail[]', image);
    });

    try {
      const response = await ProductService.insert(formData);
      if (response.status) {
        alert('Thêm sản phẩm thành công');
        navigate('/admin/product');
      } else {
        alert('Có lỗi xảy ra: ' + response.data.message);
      }
    } catch (error) {
      console.error('Lỗi xảy ra:', error.response?.data?.message);
      alert('Lỗi: ' + error.response?.data?.message);
    }
  };

  const handleImageChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setImages(selectedFiles);
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Thêm sản phẩm</h2>
        <Link
          to="/admin/product"
          className="bg-blue-600 text-white px-4 py-2 rounded-md flex items-center hover:bg-blue-700 transition duration-300"
        >
          <IoArrowBack className="mr-2" />
          Quay lại
        </Link>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Section */}
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="block font-semibold text-gray-700">Tên sản phẩm</label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>
            <div>
              <label htmlFor="slug" className="block font-semibold text-gray-700">Slug</label>
              <input
                type="text"
                id="slug"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>
            <div>
              <label htmlFor="description" className="block font-semibold text-gray-700">Mô tả</label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>
            <div>
              <label htmlFor="content" className="block font-semibold text-gray-700">Chi tiết</label>
              <textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>
            <div>
              <label htmlFor="image" className="block font-semibold text-gray-700">Hình ảnh</label>
              <input
                type="file"
                id="image"
                multiple
                onChange={handleImageChange}
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                accept="image/*"
                required
              />
            </div>
          </div>

          {/* Right Section */}
          <div className="space-y-4">
            <div>
              <label htmlFor="category_id" className="block font-semibold text-gray-700">Danh mục</label>
              <select
                id="category_id"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              >
                <option value="">Chọn danh mục</option>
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
              <label htmlFor="brand_id" className="block font-semibold text-gray-700">Thương hiệu</label>
              <select
                id="brand_id"
                value={brandId}
                onChange={(e) => setBrandId(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              >
                <option value="">Chọn thương hiệu</option>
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
              <label htmlFor="status" className="block font-semibold text-gray-700">Trạng thái</label>
              <select
                id="status"
                value={status}
                onChange={(e) => setStatus(Number(e.target.value))}
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              >
                <option value={1}>Hiển thị</option>
                <option value={0}>Ẩn</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition duration-300"
          >
            Thêm sản phẩm
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductCreate;
