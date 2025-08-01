import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import TopicServices from "../../../services/TopicServices";

const TopicEdit = () => {
  const [topicList, setTopics] = useState([]); // Renamed for clarity
  const [name, setName] = useState("");
  const [sort_order, setSortOrder] = useState(1);
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState(2);
  const { id } = useParams();

  useEffect(() => {
    (async () => {
      const data = await TopicServices.update(id);
      const topic = data.topic;
      setName(topic.name);
      setSortOrder(topic.sort_order);
      setDescription(topic.description);
      setStatus(topic.status);
    })();
  }, [id]);

  useEffect(() => {
    (async () => {
      const data = await TopicServices.index();
      setTopics(data.topics);
    })();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const topicData = new FormData();
    topicData.append("name", name);
    topicData.append("description", description);
    topicData.append("sort_order", sort_order); // Fixed spelling
    topicData.append("status", status);
    
    TopicServices.update(id, topicData).then((result) => {
      console.log(result);
      // Redirect or show success message here
    });
  };

  return (
    <div className="p-4">
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex justify-between mb-4">
          <h2 className="text-xl font-bold">Quản Lí Chủ Đề</h2>
          <Link to="/admin/topic" className="btn btn-danger text-white bg-red-500 px-4 py-2 rounded">
            Quay về trang chủ
          </Link>
        </div>
        <div className="mt-4">
          <h5 className="text-lg font-semibold mb-4">Chỉnh sửa Topic</h5>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="name" className="block mb-2 font-medium">Tên</label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="form-input border rounded-md w-full p-2"
                required
              />
            </div>
            <div className="mb-4">
              <label htmlFor="description" className="block mb-2 font-medium">Mô tả</label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="form-textarea border rounded-md w-full p-2"
                required
              ></textarea>
            </div>
            <div className="mb-4">
              <label htmlFor="sort_order" className="block mb-2 font-medium">Sắp Xếp</label>
              <select
                className="form-select border rounded-md w-full p-2"
                id="sort_order"
                value={sort_order}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="0">Chọn Vị Trí</option>
                {topicList.map((cat) => (
                  <option key={cat.id} value={cat.sort_order}>
                    Sau: {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label htmlFor="status" className="block mb-2 font-medium">Trạng thái</label>
              <select
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="form-select border rounded-md w-full p-2"
              >
                <option value="1">Xuất bản</option>
                <option value="2">Chưa xuất bản</option>
              </select>
            </div>
            <div className="mb-4">
              <button
                type="submit"
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Lưu
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TopicEdit;
