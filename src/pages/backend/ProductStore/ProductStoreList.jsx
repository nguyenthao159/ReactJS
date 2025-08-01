import React, { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { BiSolidShow } from "react-icons/bi"; // Show icon
import { Link } from "react-router-dom";
import ProductStoreService from "../../../services/ProductStoreSevices";

const ProductStoreList = () => {
  const [productstores, setProductStores] = useState([]);
  const [isLoad, setIsLoad] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const data = await ProductStoreService.getList();

        if (Array.isArray(data.productstores)) {
          setProductStores(data.productstores);
        } else {
          console.error("Invalid product store data:", data.productstores);
          setProductStores([]);
        }
      } catch (error) {
        console.error("Error fetching product stores:", error);
        setProductStores([]);
      }
    })();
  }, [isLoad]);

  const handleDelete = async (id) => {
    const result = await ProductStoreService.destroy(id);
    if (result.status) {
      alert("Xóa thành công");
      setIsLoad(!isLoad);
    }
  };

  return (
    <main className="p-8 bg-gradient-to-r from-purple-500 to-blue-400 min-h-screen">
      {/* Title Section */}
      <div className="bg-gradient-to-r from-cyan-700 to-blue-900 p-5 text-white text-3xl font-semibold text-center rounded-md shadow-lg mb-6">
        Quản lí Cửa Hàng Sản Phẩm
      </div>

      {/* Main Content Section */}
      <div className="bg-white rounded-lg shadow-xl p-6">
        <div className="flex justify-between items-center mb-6">
          {/* Add New Store Button */}
          <Link
            to="/admin/productstore/create"
            className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg shadow-lg flex items-center gap-2 transition-all"
          >
            <FaPlus /> Thêm Cửa Hàng Mới
          </Link>

          {/* Total products info */}
          <span className="text-gray-600 italic">
            Tổng số sản phẩm: {productstores.length}
          </span>
        </div>

        {/* Table Section */}
        <div className="overflow-x-auto shadow-lg rounded-lg">
          <table className="min-w-full table-auto bg-white rounded-lg">
            <thead>
              <tr className="bg-gray-100 text-left text-md font-semibold text-gray-700">
                <th className="py-3 px-6">Tên Sản Phẩm</th>
                <th className="py-3 px-6">Giá Gốc</th>
                <th className="py-3 px-6">Số Lượng</th>
                <th className="py-3 px-6">ID Sản Phẩm</th>
                <th className="py-3 px-6">Ngày Nhập</th>
                <th className="py-3 px-6 text-center">Chức Năng</th>
              </tr>
            </thead>
            <tbody>
              {productstores.length > 0 ? (
                productstores.map((productstore) => (
                  <tr
                    key={productstore.id}
                    className="hover:bg-gray-50 transition-colors duration-200"
                  >
                    <td className="border-b py-3 px-6">{productstore.productname}</td>
                    <td className="border-b py-3 px-6">{productstore.priceroot}</td>
                    <td className="border-b py-3 px-6">{productstore.qty}</td>
                    <td className="border-b py-3 px-6">{productstore.id}</td>
                    <td className="border-b py-3 px-6">{productstore.dateimport}</td>
                    <td className="border-b py-3 px-6 text-center">
                      <div className="flex justify-center space-x-2">
                        <Link
                          className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-all"
                          to={`/admin/productstore/show/${productstore.id}`}
                        >
                          <BiSolidShow />
                        </Link>
                        <Link
                          className="bg-yellow-500 text-white p-2 rounded-full hover:bg-yellow-600 transition-all"
                          to={`/admin/productstore/edit/${productstore.id}`}
                        >
                          <FaEdit />
                        </Link>
                        <button
                          className="bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-all"
                          onClick={() => handleDelete(productstore.id)}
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
                    colSpan="6"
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
    </main>
  );
};

export default ProductStoreList;
