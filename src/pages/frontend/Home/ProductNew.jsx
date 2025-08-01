import React, { useEffect, useState } from "react";
import ProductService from "../../../services/ProductServices";
import ProductCard from "../ProductCard";
const ProductNew = () => {
  const [productnew, setProductNew] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const response = await ProductService.getListProductNew(9);
        setProductNew(response.data.products); // Ensure the correct data field is being used
      } catch (err) {
        setError("Lỗi khi tải dữ liệu sản phẩm mới");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <p className="text-center">Đang tải sản phẩm mới...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="container mx-auto mt-6">
     <h1 className="font-bold bg-gray-500 text-white text-center py-2 uppercase">
            SẢN PHẨM New
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-4">
      {productnew &&
            productnew.length > 0 &&
            productnew.map((product, index) => {
              return (
                <div className="col-md" key={index}>
                  <ProductCard product={product} />
                </div>
              );
            })}
        </div>
    </div>
  );
};

export default ProductNew;