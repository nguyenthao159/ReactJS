import React, { useEffect, useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { IoArrowBack } from "react-icons/io5";
import { Link, useParams } from "react-router-dom";
import OrderService from "../../../services/OrderServieces";

const OrderShow = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null); // Change to null for better loading state handling

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const result = await OrderService.show(id);
        setOrder(result.order);
      } catch (error) {
        console.error("Failed to fetch order:", error);
      }
    };
    
    fetchOrder();
  }, [id]);

  if (!order) return <div className="text-center">Loading...</div>; // Loading state

  return (
    <div className="max-w-4xl mx-auto p-4 bg-white shadow-lg rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Chi tiết đơn hàng</h2>
        <div>
          <Link
            to="/admin/order"
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-200 mr-2"
          >
            <IoArrowBack className="inline-block mr-1" />
            Quay lại
          </Link>
          <Link
            to={`/admin/order/edit/${id}`}
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition duration-200"
          >
            <FaRegEdit className="inline-block mr-1" />
            Chỉnh sửa
          </Link>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-4 py-2 text-left">Thuộc tính</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Giá trị</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Id</td>
              <td className="border border-gray-300 px-4 py-2">{order.id}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Tên</td>
              <td className="border border-gray-300 px-4 py-2">{order.delivery_name}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Slug</td>
              <td className="border border-gray-300 px-4 py-2">{order.slug}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Email</td>
              <td className="border border-gray-300 px-4 py-2">{order.delivery_email}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Phone</td>
              <td className="border border-gray-300 px-4 py-2">{order.delivery_phone}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Address</td>
              <td className="border border-gray-300 px-4 py-2">{order.delivery_address}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Created at</td>
              <td className="border border-gray-300 px-4 py-2">{order.created_at}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Created by</td>
              <td className="border border-gray-300 px-4 py-2">{order.created_by}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Updated at</td>
              <td className="border border-gray-300 px-4 py-2">{order.updated_at}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Updated by</td>
              <td className="border border-gray-300 px-4 py-2">{order.updated_by || "Null"}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Status</td>
              <td className="border border-gray-300 px-4 py-2">{order.status}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderShow;
