import React, { useEffect, useState } from "react";
import ProductService from "../../../services/ProductServices";
import ProductCard from "../ProductCard";

const ProductSale = () => {
  const [productsale, setProductSale] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const response = await ProductService.getListProductSale(9);
        setProductSale(response.data.products);
      } catch (err) {
        setError("Lỗi khi tải dữ liệu sản phẩm sale");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <p className="text-center">Đang tải sản phẩm sale...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="container mx-auto mt-6">
      <h1 className="font-bold bg-gray-500 text-white text-center py-2 uppercase">
        SẢN PHẨM SALE
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-4">
        {productsale.map((product, index) => (
          <ProductCard product={product} key={index} />
        ))}
      </div>
    </div>
  );
};

export default ProductSale;
