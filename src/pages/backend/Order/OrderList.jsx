import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import OrderService from "../../../services/OrderServieces";
import { BiSolidShow } from "react-icons/bi";
import { FaEdit, FaToggleOff, FaToggleOn, FaTrash } from "react-icons/fa";

const OrderList = () => {
  const [orders, setOrders] = useState([]);
  const [isLoad, setIsLoad] = useState(false);

  useEffect(() => {
    (async () => {
      const {data} = await OrderService.index();
      setOrders(data.orders);
      console.log(data.message);
    })();
  }, []);

  const handleStatus = async (id) => {
    const result = await OrderService.status(id);
    if (result.status === true) {
      alert("Success");
      setIsLoad(!isLoad);
    }
  };

  const handleDelete = async (id) => {
    const result = await OrderService.destroy(id);
    if (result.status === true) {
      alert("Success");
      setIsLoad(!isLoad);
    }
  };

  return (
    <>
      <main>
        <div className="bg-white shadow-md rounded-lg mt-5 p-5">
          <div className="flex justify-between items-center mb-4">
            <strong className="text-lg">Quản Lí Đơn Hàng</strong>
            <Link className="text-red-600 hover:text-red-800 flex items-center" to="/admin/contact/trash">
              Trash <FaTrash className="ml-1" />
            </Link>
          </div>
          <div>
            <table className="min-w-full border-collapse border border-gray-200">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-4 py-2"></th>
                  <th className="border border-gray-300 px-4 py-2">Tên Order</th>
                  <th className="border border-gray-300 px-4 py-2">Email</th>
                  <th className="border border-gray-300 px-4 py-2">Phone</th>
                  <th className="border border-gray-300 px-4 py-2">Địa chỉ</th>
                  <th className="border border-gray-300 px-4 py-2">Trạng thái</th>
                  <th className="border border-gray-300 px-4 py-2 text-center">Chức năng</th>
                  <th className="border border-gray-300 px-4 py-2">Id</th>
                </tr>
              </thead>
              <tbody>
                {orders && orders.length > 0 && orders.map((Order) => (
                  <tr key={Order.id} className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-2">
                      <input type="checkbox" />
                    </td>
                    <td className="border border-gray-300 px-4 py-2">{Order.delivery_name}</td>
                    <td className="border border-gray-300 px-4 py-2">{Order.delivery_email}</td>
                    <td className="border border-gray-300 px-4 py-2">{Order.delivery_phone}</td>
                    <td className="border border-gray-300 px-4 py-2">{Order.delivery_address}</td>
                    <td className="border border-gray-300 px-4 py-2">{Order.status}</td>
                    <td className="border border-gray-300 px-4 py-2 text-center">
                      <button
                        className={`px-2 py-1 rounded ${Order.status === 1 ? "bg-green-500" : "bg-red-500"} text-white`}
                        onClick={() => handleStatus(Order.id)}
                      >
                        {Order.status === 1 ? <FaToggleOn /> : <FaToggleOff />}
                      </button>
                      <Link
                        className="bg-blue-500 text-white rounded px-2 py-1 mx-1"
                        to={`/admin/order/show/${Order.id}`}
                      >
                        <BiSolidShow />
                      </Link>
                      <Link
                        className="bg-blue-500 text-white rounded px-2 py-1 mx-1"
                        to={`/admin/order/edit/${Order.id}`}
                      >
                        <FaEdit />
                      </Link>
                      <button
                        className="bg-red-500 text-white rounded px-2 py-1"
                        onClick={() => handleDelete(Order.id)}
                      >
                        <FaTrash />
                      </button>
                    </td>
                    <td className="border border-gray-300 px-4 py-2">{Order.id}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  );
};

export default OrderList;
