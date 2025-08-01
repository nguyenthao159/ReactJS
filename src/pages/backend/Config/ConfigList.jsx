import React, { useEffect, useState } from "react";
import { FaEdit, FaToggleOff, FaToggleOn, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";
import Configervices from "../../../services/ConfigServices";
import { BiSolidShow } from "react-icons/bi";

const ConfigList = () => {
  const [config, setconfig] = useState([]);
  const [isLoad, setIsLoad] = useState(false);

  useEffect(() => {
    (async () => {
      const { data } = await Configervices.index();
      console.log(data);
      setconfig(data.configs);
      console.log(data.message);
    })();
  }, [isLoad]);

  const handleStatus = async (id) => {
    const result = await Configervices.status(id);
    if (result.status === true) {
      alert("Thành công");
      setIsLoad(!isLoad);
    }
  };

  const handleDelete = async (id) => {
    const result = await Configervices.destroy(id);
    if (result.status === true) {
      alert("Thành công");
      setIsLoad(!isLoad);
    }
  };

  return (
    <main className="p-5 bg-white shadow rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Quản Lí Config</h2>
        <Link className="btn btn-danger flex items-center space-x-1" to={"/"}>
          <FaTrash />
          <span>Trash</span>
        </Link>
      </div>
      <div>
        <table className="min-w-full bg-gray-100 divide-y divide-gray-200">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 text-left text-sm font-medium text-gray-600">
                Tên config
              </th>
              <th className="p-3 text-left text-sm font-medium text-gray-600">
                Email
              </th>
              <th className="p-3 text-left text-sm font-medium text-gray-600">
                Điện thoại
              </th>
              <th className="p-3 text-left text-sm font-medium text-gray-600">
                Address
              </th>
              <th className="p-3 text-center text-sm font-medium text-gray-600">
                Id
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {config &&
              config.length > 0 &&
              config.map((config) => (
                <tr key={config.id}>
                  <td className="p-3">
                    <input type="checkbox" />
                  </td>
                  <td className="p-3">{config.site_name}</td>
                  <td className="p-3">{config.email}</td>
                  <td className="p-3">{config.phone}</td>
                  <td className="p-3">{config.address}</td>

                  <td className="p-3 text-center">
                    <button
                      className={
                        config.status === 1
                          ? "btn btn-success"
                          : "btn btn-danger"
                      }
                      onClick={() => handleStatus(config.id)}
                    >
                      {config.status === 1 ? <FaToggleOn /> : <FaToggleOff />}
                    </button>
                    <Link
                      className="btn btn-info mx-1"
                      to={"/admin/config/show/" + config.id}
                    >
                      <BiSolidShow />
                    </Link>
                    <Link
                      className="btn btn-info mx-1"
                      to={"/admin/config/edit/" + config.id}
                    >
                      <FaEdit />
                    </Link>
                    <button
                      className="btn btn-danger mx-1"
                      onClick={() => handleDelete(config.id)}
                    >
                      <FaTrash />
                    </button>
                  </td>
                  <td className="p-3 text-center">{config.id}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default ConfigList;
