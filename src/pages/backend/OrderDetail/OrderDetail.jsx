import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaRegEdit } from "react-icons/fa";
import { CiTrash } from "react-icons/ci";
import OrderDetailServieces from "../../../services/OrderDetailServices";

const OrderDetail = () => {
  const [orderdetail, setOrderDetail] = useState([]);
  const [isLoad, setIsLoad] = useState(false);
  useEffect(() => {
    (async () => {
      const {data} = await OrderDetailServieces.index();
      setOrderDetail(data.orderdetails);
      console.log(data.message);
    })();
  }, []);
  const handleDelete = async (id) => {
    const result = await OrderDetailServieces.destroy(id);
    if (result.status === true) {
      alert("Success");
      setIsLoad(!isLoad);
    }
  };
  return (
    <div className="flex flex-col">
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border border-gray-300">
          <thead>
            <tr className="bg-gray-100 text-capitalize">
              <th className="border border-gray-300 px-4 py-2 text-center">#</th>
              <th className="border border-gray-300 px-4 py-2 text-center">ID</th>
              <th className="border border-gray-300 px-4 py-2">Product ID</th>
              <th className="border border-gray-300 px-4 py-2">Giá</th>
              <th className="border border-gray-300 px-4 py-2">Số lượng</th>
              <th className="border border-gray-300 px-4 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {orderdetail && orderdetail.length > 0 && orderdetail.map((item, index) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2 text-center">
                  <input type="checkbox" />
                </td>
                <td className="border border-gray-300 px-4 py-2 text-center">{item.id}</td>
                <td className="border border-gray-300 px-4 py-2">{item.product_id}</td>
                <td className="border border-gray-300 px-4 py-2">{item.price}</td>
                <td className="border border-gray-300 px-4 py-2">{item.qty}</td>
                <td className="border border-gray-300 px-4 py-2 text-center">
                  <div className="flex justify-center space-x-2">
                    <Link
                      to={`/admin/orderdetail/edit/${item.id}`}
                      className="bg-blue-500 text-white hover:bg-blue-600 p-2 rounded"
                    >
                      <FaRegEdit />
                    </Link>
                    <button
                        className="bg-red-500 text-white rounded px-2 py-1"
                        onClick={() => handleDelete(orderdetail.id)}
                      >                      <CiTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderDetail;
