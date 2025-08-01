import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import OrderService from "../../../services/OrderServieces";

const OrderEdit = () => {
  const [name, setDeliveryName] = useState("");
  const [email, setDeliveryEmail] = useState("");
  const [phone, setDeliveryPhone] = useState("");
  const [address, setDeliveryAddress] = useState("");
  const [status, setStatus] = useState(2);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const data = await OrderService.update(id);
      const order = data.orders;
      setDeliveryName(order.name);
      setDeliveryEmail(order.email);
      setDeliveryPhone(order.phone);
      setDeliveryAddress(order.address);
      setStatus(order.status);
    })();
  }, [id]);

  const handleSave = async (e) => {
    e.preventDefault();
    const order = new FormData();
    order.append("name", name);
    order.append("email", email);
    order.append("phone", phone);
    order.append("address", address);
    order.append("status", status);

    await OrderService.update(id, order);
    navigate("/admin/order", { replace: true });
  };

  return (
    <main>
      <div className="bg-white shadow-md rounded-lg mt-5 p-5">
        <div className="flex justify-between items-center mb-4">
          <strong className="text-lg">Quản lý Đơn hàng</strong>
          <Link className="text-red-600 hover:text-red-800" to="/admin/order">
            Quay về trang chủ
          </Link>
        </div>
        <div className="flex">
          <div className="w-full max-w-md">
            <form onSubmit={handleSave}>
              <div className="mb-4">
                <label htmlFor="name" className="block mb-1 font-medium">Tên</label>
                <input
                  type="text"
                  id="name"
                  className="border border-gray-300 rounded-md p-2 w-full"
                  value={name}
                  onChange={(e) => setDeliveryName(e.target.value)}
                  required
                />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="block mb-1 font-medium">Email</label>
                <input
                  type="email"
                  id="email"
                  className="border border-gray-300 rounded-md p-2 w-full"
                  value={email}
                  onChange={(e) => setDeliveryEmail(e.target.value)}
                  required
                />
              </div>
              <div className="mb-4">
                <label htmlFor="phone" className="block mb-1 font-medium">Số điện thoại</label>
                <input
                  type="text"
                  id="phone"
                  className="border border-gray-300 rounded-md p-2 w-full"
                  value={phone}
                  onChange={(e) => setDeliveryPhone(e.target.value)}
                  required
                />
              </div>
              <div className="mb-4">
                <label htmlFor="address" className="block mb-1 font-medium">Địa chỉ</label>
                <input
                  type="text"
                  id="address"
                  className="border border-gray-300 rounded-md p-2 w-full"
                  value={address}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  required
                />
              </div>
              <div className="mb-4">
                <label htmlFor="image" className="block mb-1 font-medium">Hình Ảnh</label>
                <input type="file" id="image" className="border border-gray-300 rounded-md p-2 w-full" />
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

export default OrderEdit;
