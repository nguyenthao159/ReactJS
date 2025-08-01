import React, { useEffect, useState } from "react";
import ProductSaleService from "../../../services/ProductSaleServices";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { BiSolidShow } from "react-icons/bi"; // Show icon
import { Link } from "react-router-dom";

const ProductSaleList = () => {
  const [productsales, setProductSales] = useState([]);
  const [isLoad, setIsLoad] = useState(false);

  useEffect(() => {
    (async () => {
      const {data} = await ProductSaleService.getList();
      if (Array.isArray(data.product_sales)) {
        setProductSales(data.product_sales);
      } else {
        console.error("Invalid product sale data:", data.product_sales);
        setProductSales([]);
      }
      console.log(data.message);
    })();
  }, [isLoad]);

  const handleDelete = async (id) => {
    const result = await ProductSaleService.destroy(id);
    if (result.status) {
      alert("Xóa thành công");
      setIsLoad(!isLoad);
    }
  };

  return (
    <>
      <div className="p-6 bg-gray-50">
        <div className="bg-white shadow-xl rounded-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-3xl font-semibold text-gray-800">Quản lí Khuyến Mãi Sản Phẩm</h2>
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-all"
              onClick={() => {} /* handle form toggle */}
            >
              <FaPlus /> Thêm Khuyến Mãi Mới
            </button>
          </div>
          
          {/* Display success message if any */}
          <div className="mb-4 p-4 bg-green-100 text-green-800 border border-green-300 rounded-md shadow-md">
            {/* Success message here */}
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full table-auto bg-white rounded-lg shadow-md">
              <thead>
                <tr className="bg-gray-100 text-left text-sm font-semibold text-gray-700">
                  <th className="py-3 px-4">Hình ảnh</th>
                  <th className="py-3 px-4">Tên Sản Phẩm</th>
                  <th className="py-3 px-4">Danh Mục</th>
                  <th className="py-3 px-4">Thương Hiệu</th>
                  <th className="py-3 px-4">Giá Khuyến Mãi</th>
                  <th className="py-3 px-4">ID Sản Phẩm</th>
                  <th className="py-3 px-4 text-center">Chức Năng</th>
                </tr>
              </thead>
              <tbody>
                {productsales.length > 0 ? (
                  productsales.map((productsale) => (
                    <tr
                      key={productsale.id}
                      className="border-b hover:bg-gray-50"
                    >
                      <td className="py-3 px-4">
                        <img
                          src={productsale.thumbnail} // Assuming image URL is available
                          alt={productsale.name}
                          className="w-20 h-20 object-cover rounded"
                        />
                      </td>
                      <td className="py-3 px-4">{productsale.name}</td>
                      <td className="py-3 px-4">{productsale.categoryname}</td>
                      <td className="py-3 px-4">{productsale.brandname}</td>
                      <td className="py-3 px-4">{productsale.price_sale}</td>
                      <td className="py-3 px-4">{productsale.id}</td>
                      <td className="py-3 px-4">
                        <div className="flex justify-center space-x-2">
                          <Link
                            className="bg-blue-600 text-white text-xl p-3 rounded-full hover:bg-blue-700 transition-all"
                            to={`/admin/productsale/show/${productsale.id}`}
                          >
                            <BiSolidShow />
                          </Link>
                          <Link
                            className="bg-yellow-500 text-white text-xl p-3 rounded-full hover:bg-yellow-600 transition-all"
                            to={`/admin/productsale/edit/${productsale.id}`}
                          >
                            <FaEdit />
                          </Link>
                          <button
                            className="bg-red-600 text-white text-xl p-3 rounded-full hover:bg-red-700 transition-all"
                            onClick={() => handleDelete(productsale.id)}
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="7"
                      className="text-center py-4 text-gray-500"
                    >
                      Không có sản phẩm nào
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductSaleList;
