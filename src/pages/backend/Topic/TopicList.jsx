import { Link } from "react-router-dom";
import { CiTrash } from "react-icons/ci";
import { FaRegEdit, FaToggleOff, FaToggleOn } from "react-icons/fa";
import { useState, useEffect } from "react";
import TopicServices from "../../../services/TopicServices";
import { BiSolidShow } from "react-icons/bi";

const TopicList = () => {
  const [isLoad, setIsLoad] = useState(false);
  const [topic, setTopics] = useState([]);
  const [name, setName] = useState("");
  const [sort_order, setSortOrder] = useState(0);
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState(2);

  useEffect(() => {
    (async () => {
      const {data}  = await TopicServices.index();
      setTopics(data.topics);
      console.log(data.message);
    })();
  }, [isLoad]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const topicData = new FormData();
    topicData.append("name", name);
    topicData.append("description", description);
    topicData.append("sort_order", sort_order);
    topicData.append("status", status);
    try {
      const result = await TopicServices.insert(topic);

      if (result && result.status) {
        alert("topic được lưu thành công!");
        setIsLoad(!isLoad); // Trigger a reload
        setName("");
        setDescription("");
        setSortOrder(0);
        setStatus(2);
      } else {
        alert("Lưu topic thất bại. Vui lòng kiểm tra lại dữ liệu.");
      }
    } catch (error) {
      console.error("Error saving topic:", error);
      alert("Có lỗi xảy ra khi lưu topic.");
    }
  };

  const handleStatus = async (id) => {
    const result = await TopicServices.status(id);
    if (result.status === true) {
      alert("Thành công");
      setIsLoad(!isLoad);
    }
  };

  const handleDelete = async (id) => {
    const result = await TopicServices.destroy(id);
    if (result.status === true) {
      alert("Thành công");
      setIsLoad(!isLoad);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white shadow-lg rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Quản Lí Chủ Đề</h2>
        <Link to="/" className="btn btn-danger flex items-center">
          <CiTrash className="mr-2" />
          Thùng rác
        </Link>
      </div>

      <div className="flex">
        <div className="w-1/3 pr-4">
          <h5 className="text-lg font-semibold mb-2">Thêm topic</h5>
          <form onSubmit={handleSubmit} className="bg-gray-100 p-4 rounded-lg">
            <div className="mb-2">
              <label htmlFor="name" className="block mb-1">
                Tên
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2 border rounded"
              />
            </div>
            <div className="mb-2">
              <label htmlFor="description" className="block mb-1">
                Mô tả
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-2 border rounded"
              ></textarea>
            </div>
            {/* <div className="mb-2">
              <label htmlFor="sort_order" className="block mb-1">
                Sắp Xếp
              </label>
              <select
                id="sort_order"
                value={sort_order}
                onChange={(e) => setSortOrder(e.target.value)}
                className="w-full p-2 border rounded"
              >
                <option value="0">Chọn Vị Trí</option>
                {topic &&
                  topic.length > 0 &&
                  topic.map((item) => (
                    <option key={item.id} value={item.id}>
                      Sau: {item.name}
                    </option>
                  ))}
              </select>
            </div> */}
            <div className="mb-2">
              <label htmlFor="status" className="block mb-1">
                Trạng thái
              </label>
              <select
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full p-2 border rounded"
              >
                <option value="1">Xuất bản</option>
                <option value="2">Chưa xuất bản</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
            >
              Thêm
            </button>
          </form>
        </div>

        <div className="w-2/3 pl-4">
          <table className="min-w-full border-collapse border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-center">
                  #
                </th>
                <th className="border border-gray-300 px-4 py-2 text-center">
                  ID
                </th>
                <th className="border border-gray-300 px-4 py-2">Tên</th>
                <th className="border border-gray-300 px-4 py-2">Slug</th>
                <th className="border border-gray-300 px-4 py-2">Mô tả</th>
                <th className="border border-gray-300 px-4 py-2 text-center">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody>
              {topic &&
                topic.length > 0 &&
                topic.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-2 text-center">
                      <input type="checkbox" />
                    </td>
                    <td className="border border-gray-300 px-4 py-2 text-center">
                      {item.id}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {item.name}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {item.slug}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {item.description}
                    </td>
                    <td className="border border-gray-300 px-4 py-2 text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          className={`btn btn-sm ${
                            item.status === 1 ? "bg-green-500" : "bg-red-500"
                          } text-white rounded px-2 py-1 hover:opacity-80`}
                          onClick={() => handleStatus(item.id)}
                        >
                          {item.status === 1 ? <FaToggleOn /> : <FaToggleOff />}
                        </button>

                        <Link
                          className="btn btn-sm bg-blue-500 text-white rounded px-2 py-1 hover:bg-blue-600"
                          to={`/admin/topic/show/${item.id}`}
                        >
                          <BiSolidShow />
                        </Link>

                        <Link
                          to={`/admin/topic/edit/${item.id}`}
                          className="btn btn-sm bg-yellow-500 text-white rounded px-2 py-1 hover:bg-yellow-600"
                        >
                          <FaRegEdit />
                        </Link>

                        <button
                          className="btn btn-sm bg-red-500 text-white rounded px-2 py-1 hover:bg-red-600"
                          onClick={() => handleDelete(item.id)}
                        >
                          <CiTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TopicList;
