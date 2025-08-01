import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProductServices from "../../services/ProductServices";
import { imageURL } from "../../constants";

const ProductDetail = () => {
  const [product, setProduct] = useState(null); // Khởi tạo là null để kiểm tra xem có dữ liệu chưa
  const [productothers, setProductOthers] = useState([]);
  const [loading, setLoading] = useState(true); // Trạng thái loading
  const { slug } = useParams();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true); // Khi bắt đầu fetch thì set loading = true
      try {
        const response = await ProductServices.getListProductDetail(slug);
        // Kiểm tra dữ liệu trả về từ API
        if (response && response.product && response.productother) {
          setProduct(response.product);
          setProductOthers(response.productother);
        } else {
          console.error("Dữ liệu không hợp lệ:", response);
        }
      } catch (error) {
        console.error("Lỗi khi tải sản phẩm:", error);
      } finally {
        setLoading(false); // Khi đã xong fetch thì set loading = false
      }
    };
    fetchProduct();
  }, [slug]); // Chạy lại effect mỗi khi slug thay đổi

  const [quantity, setQuantity] = useState(1);
  const handleIncrease = () => {
    setQuantity(quantity + 1);
  };

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = () => {
    alert(`Đã thêm ${quantity} sản phẩm vào giỏ hàng`);
  };

  // Kiểm tra nếu đang loading thì hiển thị thông báo loading
  if (loading) {
    return <div>Đang tải dữ liệu...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto bg-white p-8 rounded-lg shadow-xl mt-10">
      <div className="grid md:grid-cols-2 gap-12">
        {/* Hình ảnh sản phẩm */}
        <div className="relative">
        <img
              className="w-full h-full object-cover rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300"
        src={`${imageURL}/products/${product.images[0].thumbnail}`}
        alt={product.name}
      />
        </div>

        {/* Thông tin sản phẩm */}
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-4xl font-semibold text-gray-900 mb-4">
              {product.name}
            </h1>
            <p className="text-lg text-gray-600 mb-6">{product.description}</p>

            <div className="flex items-center mb-6">
              <span className="text-lg font-semibold text-gray-500 line-through mr-3">
                1,500,000 VND
              </span>
              <span className="text-3xl text-red-600 font-bold">
                1,200,000 VND
              </span>
            </div>
          </div>

          {/* Chọn số lượng */}
<div className="flex items-center space-x-4 mb-6">
            <label htmlFor="quantity" className="text-lg font-medium text-gray-700">
              Số lượng:
            </label>

            <div className="flex items-center border-2 border-gray-300 rounded-lg overflow-hidden">
              {/* Nút Giảm */}
              <button
                onClick={handleDecrease}
                className="w-12 h-12 bg-gray-200 hover:bg-gray-300 text-2xl text-gray-700 font-semibold focus:outline-none transition duration-300"
                disabled={quantity <= 1} // Disable khi số lượng = 1
              >
                -
              </button>

              {/* Hiển thị số lượng */}
              <div className="w-20 h-12 flex items-center justify-center bg-white text-xl font-semibold text-gray-800">
                {quantity}
              </div>

              {/* Nút Tăng */}
              <button
                onClick={handleIncrease}
                className="w-12 h-12 bg-gray-200 hover:bg-gray-300 text-2xl text-gray-700 font-semibold focus:outline-none transition duration-300"
              >
                +
              </button>
            </div>
          </div>

          {/* Nút thêm vào giỏ hàng */}
          <button
            onClick={handleAddToCart}
            className="w-full py-3 bg-green-500 text-white text-lg font-semibold rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300 hover:bg-green-600"
          >
            Thêm vào giỏ hàng
          </button>
        </div>
      </div>

      {/* Các sản phẩm khác */}
      <div className="mt-16">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">
          Các sản phẩm khác
        </h2>
        <div className="grid md:grid-cols-4 gap-8" >
          {productothers.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition duration-300"
            >
              <Link to={`/san-pham/${product.slug}`}>
              <img
                 src={`${imageURL}/products/${product.images[0].thumbnail}`}
                alt={product.name}
                className="w-full h-60 object-cover group-hover:opacity-80 transition-opacity duration-300"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-800">
                  {product.name}
                </h3>
                <p className="text-lg text-gray-500 mt-2">{product.price}</p>
              </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;