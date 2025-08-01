import React, { useEffect, useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { IoArrowBack } from "react-icons/io5";
import { Link, useParams } from "react-router-dom";
import ContactServices from '../../../services/ContactServices';

const ContactShow = () => {
  const { id } = useParams();
  const [contact, setContacts] = useState([]);

  useEffect(() => {
    (async () => {
      const result = await ContactServices.show(id);
      setContacts(result.contact);
    })();
  }, [id]);

  return (
    <div className="bg-white shadow-md rounded-lg mt-5 p-5">
      <div className="flex justify-between items-center mb-4">
        <strong className="text-lg">Chi tiết liên hệ</strong>
        <div>
          <Link
            to="/admin/product"
            className="bg-blue-500 text-white hover:bg-blue-600 px-3 py-2 rounded mr-2"
          >
            <IoArrowBack className="inline-block mr-1" />
            Quay lại
          </Link>
          <Link
            to={`/admin/product/edit/${id}`}
            className="bg-green-500 text-white hover:bg-green-600 px-3 py-2 rounded"
          >
            <FaRegEdit className="inline-block mr-1" />
            Chỉnh sửa
          </Link>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-4 py-2 text-left">Thuộc tính</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Giá trị</th>
            </tr>
          </thead>
          <tbody>
            <tr className="hover:bg-gray-50">
              <td className="border border-gray-300 px-4 py-2">Id</td>
              <td className="border border-gray-300 px-4 py-2">{contact.id}</td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="border border-gray-300 px-4 py-2">Tên</td>
              <td className="border border-gray-300 px-4 py-2">{contact.name}</td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="border border-gray-300 px-4 py-2">Slug</td>
              <td className="border border-gray-300 px-4 py-2">{contact.slug}</td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="border border-gray-300 px-4 py-2">Email</td>
              <td className="border border-gray-300 px-4 py-2">{contact.email}</td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="border border-gray-300 px-4 py-2">Phone</td>
              <td className="border border-gray-300 px-4 py-2">{contact.phone}</td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="border border-gray-300 px-4 py-2">Title</td>
              <td className="border border-gray-300 px-4 py-2">{contact.title}</td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="border border-gray-300 px-4 py-2">Created at</td>
              <td className="border border-gray-300 px-4 py-2">{contact.created_at}</td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="border border-gray-300 px-4 py-2">Created by</td>
              <td className="border border-gray-300 px-4 py-2">{contact.created_by}</td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="border border-gray-300 px-4 py-2">Updated at</td>
              <td className="border border-gray-300 px-4 py-2">{contact.updated_at}</td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="border border-gray-300 px-4 py-2">Updated by</td>
              <td className="border border-gray-300 px-4 py-2">{contact.updated_by || "Null"}</td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="border border-gray-300 px-4 py-2">Status</td>
              <td className="border border-gray-300 px-4 py-2">{contact.status}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ContactShow;
