import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { imageURL } from "../../constants";
import PostServices from "../../services/PostServices";

const PostAll = () => {
  const [postall, setPostAll] = useState([]);
  useEffect(() => {
    (async () => {
      const data = await PostServices.getAllPost(12);
      setPostAll(data.posts);
    })();
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-center text-3xl font-semibold text-gray-800 mb-8">Tất cả bài viết</h2>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {postall &&
          postall.length > 0 &&
          postall.map((post, index) => (
            <div key={index} className="bg-white shadow-lg rounded-lg overflow-hidden">
              <Link to={`/post/${post.id}`} className="block text-gray-900 hover:text-blue-500">
                <img
                  src={`${imageURL}/posts/${post.thumbnail}`}
                  alt={post.image}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-bold mb-2">{post.title}</h3>
                  <p className="text-gray-700">{post.content}</p>
                </div>
              </Link>
            </div>
          ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center space-x-2 mt-8">
        <button className="text-gray-500 hover:text-blue-500">&laquo;</button>
        <button className="px-3 py-1 bg-blue-500 text-white rounded">1</button>
        <button className="px-3 py-1 text-blue-500 hover:bg-blue-500 hover:text-white rounded">2</button>
        <button className="px-3 py-1 text-blue-500 hover:bg-blue-500 hover:text-white rounded">3</button>
        <button className="px-3 py-1 text-blue-500 hover:bg-blue-500 hover:text-white rounded">4</button>
        <button className="text-gray-500 hover:text-blue-500">&raquo;</button>
      </div>
    </div>
  );
};

export default PostAll;
