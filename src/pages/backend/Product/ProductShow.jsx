import React, { useEffect, useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { IoArrowBack } from "react-icons/io5";
import { Link, useParams } from "react-router-dom";
import ProductService from "../../../services/ProductServices";

const ProductShow = () => {
  const { id } = useParams();
  const [product, setProduct] = useState({});

  useEffect(() => {
    (async () => {
      const result = await ProductService.show(id);
      setProduct(result.products);
    })();
  },);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Chi tiết sản phẩm</h2>
        <div>
          <Link to="/admin/product" className="btn btn-sm btn-primary text-blue-500 hover:underline mr-3">
            <IoArrowBack className="inline-block mr-1" />
            Quay lại
          </Link>
          <Link to={`/admin/product/edit/${id}`} className="btn btn-sm btn-success text-green-500 hover:underline">
            <FaRegEdit className="inline-block mr-1" />
            Chỉnh sửa
          </Link>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-300">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b font-medium text-left">Thuộc tính</th>
              <th className="py-2 px-4 border-b font-medium text-left">Giá trị</th>
            </tr>
          </thead>
          <tbody>
            <tr className="hover:bg-gray-100">
              <td className="py-2 px-4 border-b">Id</td>
              <td className="py-2 px-4 border-b">{product.id}</td>
            </tr>
            <tr className="hover:bg-gray-100">
              <td className="py-2 px-4 border-b">Brand id</td>
              <td className="py-2 px-4 border-b">{product.brand_id}</td>
            </tr>
            <tr className="hover:bg-gray-100">
              <td className="py-2 px-4 border-b">Category id</td>
              <td className="py-2 px-4 border-b">{product.category_id}</td>
            </tr>
            <tr className="hover:bg-gray-100">
              <td className="py-2 px-4 border-b">Tên</td>
              <td className="py-2 px-4 border-b">{product.name}</td>
            </tr>
            <tr className="hover:bg-gray-100">
              <td className="py-2 px-4 border-b">Slug</td>
              <td className="py-2 px-4 border-b">{product.slug}</td>
            </tr>
            <tr className="hover:bg-gray-100">
              <td className="py-2 px-4 border-b">Ảnh</td>
              <td className="py-2 px-4 border-b">
                <img
                  src={`products/${product.image}`}
                  alt=""
                  className="h-24 object-contain"
                />
              </td>
            </tr>
            <tr className="hover:bg-gray-100">
              <td className="py-2 px-4 border-b">Detail</td>
              <td className="py-2 px-4 border-b">{product.detail}</td>
            </tr>
            <tr className="hover:bg-gray-100">
              <td className="py-2 px-4 border-b">Description</td>
              <td className="py-2 px-4 border-b">{product.description}</td>
            </tr>
            <tr className="hover:bg-gray-100">
              <td className="py-2 px-4 border-b">Giá</td>
              <td className="py-2 px-4 border-b">{product.price}</td>
            </tr>
            
            <tr className="hover:bg-gray-100">
              <td className="py-2 px-4 border-b">Created at</td>
              <td className="py-2 px-4 border-b">{product.created_at}</td>
            </tr>
            <tr className="hover:bg-gray-100">
              <td className="py-2 px-4 border-b">Created by</td>
              <td className="py-2 px-4 border-b">{product.created_by}</td>
            </tr>
            <tr className="hover:bg-gray-100">
              <td className="py-2 px-4 border-b">Updated at</td>
              <td className="py-2 px-4 border-b">{product.updated_at}</td>
            </tr>
            <tr className="hover:bg-gray-100">
              <td className="py-2 px-4 border-b">Updated by</td>
              <td className="py-2 px-4 border-b">{product.updated_by || "Null"}</td>
            </tr>
            <tr className="hover:bg-gray-100">
              <td className="py-2 px-4 border-b">Status</td>
              <td className="py-2 px-4 border-b">{product.status}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductShow;
