import React, { useEffect, useState } from 'react';
import { FaEdit, FaToggleOff, FaToggleOn, FaTrash } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import ContactServices from '../../../services/ContactServices';
import { BiSolidShow } from 'react-icons/bi';

const ContactList = () => {
  const [contacts, setContacts] = useState([]);
  const [isLoad, setIsLoad] = useState(false);

  useEffect(() => {
    (async () => {
      const {data} = await ContactServices.index();
      setContacts(data.contacts);
      console.log(data.message);
    })();
  }, [isLoad]);

  const handleStatus = async (id) => {
    const result = await ContactServices.status(id);
    if (result.status === true) {
      alert("Thành công");
      setIsLoad(!isLoad);
    }
  };

  const handleDelete = async (id) => {
    const result = await ContactServices.destroy(id);
    if (result.status === true) { 
      alert("Thành công");
      setIsLoad(!isLoad);
    }
  };

  return (
    <main className="p-5 bg-white shadow rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Quản Lí Liên Hệ</h2>
        <Link className="btn btn-danger flex items-center space-x-1" to={"/"}>
          <FaTrash />
          <span>Trash</span>
        </Link>
      </div>
      <div>
        <table className="min-w-full bg-gray-100 divide-y divide-gray-200">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 text-left text-sm font-medium text-gray-600"></th>
              <th className="p-3 text-left text-sm font-medium text-gray-600">Tên Contact</th>
              <th className="p-3 text-left text-sm font-medium text-gray-600">Email</th>
              <th className="p-3 text-left text-sm font-medium text-gray-600">Điện thoại</th>
              <th className="p-3 text-left text-sm font-medium text-gray-600">Title</th>
              <th className="p-3 text-left text-sm font-medium text-gray-600">Ngày tạo</th>
              <th className="p-3 text-center text-sm font-medium text-gray-600">Chức năng</th>
              <th className="p-3 text-center text-sm font-medium text-gray-600">Id</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {contacts && contacts.length > 0 && contacts.map((contact) => (
              <tr key={contact.id}>
                <td className="p-3">
                  <input type="checkbox" />
                </td>
                <td className="p-3">{contact.name}</td>
                <td className="p-3">{contact.email}</td>
                <td className="p-3">{contact.phone}</td>
                <td className="p-3">{contact.title}</td>
                <td className="p-3">{contact.created_at}</td>
                <td className="p-3 text-center">
                  <button
                    className={
                      contact.status === 1 ? "btn btn-success" : "btn btn-danger"
                    }
                    onClick={() => handleStatus(contact.id)}
                  >
                    {contact.status === 1 ? <FaToggleOn /> : <FaToggleOff />}
                  </button>
                  <Link
                    className="btn btn-info mx-1"
                    to={"/admin/contact/show/" + contact.id}
                  >
                    <BiSolidShow />
                  </Link>
                  <Link
                    className="btn btn-info mx-1"
                    to={"/admin/contact/edit/" + contact.id}
                  >
                    <FaEdit />
                  </Link>
                  <button
                    className="btn btn-danger mx-1"
                    onClick={() => handleDelete(contact.id)}
                  >
                    <FaTrash />
                  </button>
                </td>
                <td className="p-3 text-center">{contact.id}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default ContactList;
