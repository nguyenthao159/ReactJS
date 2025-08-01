import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import OrderDetailServices from "../../../services/OrderDetailServices";

const OrderDetailEdit = () => {
  const [price, setPrice] = useState(0);
  const [qty, setQty] = useState("");
  const [status, setStatus] = useState(2);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const data = await OrderDetailServices.update(id);
      const order = data.orders;
      setPrice(order.price);
      setQty(order.qty);
      setStatus(order.status);
    })();
  }, [id]);

  const handleSave = async (e) => {
    e.preventDefault();
    const order = new FormData();
    order.append("name", price);
    order.append("email", qty);
    order.append("status", status);

    await OrderDetailServices.update(id, order);
    navigate("/admin/orderdetail", { replace: true });
  };

  return (
    <main>
      <div className="bg-white shadow-md rounded-lg mt-5 p-5">
        <div className="flex justify-between items-center mb-4">
          <strong className="text-lg">Quản lý Đơn hàng</strong>
          <Link className="text-red-600 hover:text-red-800" to="/admin/orderdetail">
            Quay về trang chủ
          </Link>
        </div>
        <div className="flex">
          <div className="w-full max-w-md">
            <form onSubmit={handleSave}>
            <div>
            <label htmlFor="price" className="block mb-1 font-medium">
              Giá
            </label>
            <input
              type="number"
              id="price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>
          <div>
            <label htmlFor="price" className="block mb-1 font-medium">
              Giá
            </label>
            <input
              type="number"
              id="qty"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>
             
              
              <div className="mb-4">
                <label htmlFor="status" className="block mb-1 font-medium">Trạng thái</label>
                <select
                  className="border border-gray-300 rounded-md p-2 w-full"
                  id="status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="1">Hoạt động</option>
                  <option value="2">Không hoạt động</option>
                </select>
              </div>
              <div className="mb-4">
                <button
                  type="submit"
                  className="bg-green-500 text-white rounded-md px-4 py-2 hover:bg-green-600"
                >
                  Lưu
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
};

export default OrderDetailEdit;
