import React from "react";
import { imageURL } from "../../constants";
import { ShoppingCartIcon } from "@heroicons/react/outline";

const ProductCard = ({ product }) => {
  const showPrice = () => {
    if (product.pricesale > 0) {
      return (
        <div className="flex gap-2 items-center">
          <span className="text-red-500 font-bold">
            {parseFloat(product.pricesale).toLocaleString("VI-vi")} VND
          </span>
          <del className="text-gray-500">
            {parseFloat(product.price).toLocaleString("VI-vi")} VND
          </del>
        </div>
      );
    } else {
      return (
        <div className="flex items-center">
          <span>{parseFloat(product.price).toLocaleString("VI-vi")} VND</span>
        </div>
      );
    }
  };

  return (
    <div className="border rounded-lg bg-white p-4 shadow hover:shadow-lg transition-all transform hover:-translate-y-1  hover:bg-blue-600  ease-in-out hover:scale-104">
      <img
        className="w-full h-48 object-cover mb-4 rounded"
        src={`${imageURL}/products/${product.images[0].thumbnail}`}
        alt={product.name}
      />
      <h2 className="text-lg font-semibold mb-2">{product.name}</h2>
      <div className="flex items-center justify-between mb-2">
        {showPrice()}
        <ShoppingCartIcon className="w-5 h-5 text-gray-600 hover:text-gray-800 transition duration-300 cursor-pointer" />
      </div>
      <p className="text-gray-600 mb-4">
        Mô tả ngắn gọn về sản phẩm này. Phong cách và tinh tế cho ngày đặc biệt của bạn.
      </p>
      <a href={`/san-pham/${product.slug}`} className="text-blue-500 hover:underline">
        Xem Chi Tiết
      </a>
    </div>
  );
};

export default ProductCard;
