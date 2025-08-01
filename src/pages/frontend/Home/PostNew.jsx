import React, { useEffect, useState } from "react";

import { imageURL } from "../../../constants";
import PostServices from "../../../services/PostServices";
import { Link } from "react-router-dom";
const PostNew = () => {
  const [postnew, setPostNew] = useState([]);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const data = await PostServices.getListPostNew(3);
        setPostNew(data.posts);
      } catch (error) {
        console.error("Error fetching posts:", error);
      }
    }
    fetchPosts();
  }, []);

  return (
    <>
     <h1 className="font-bold bg-gray-500 text-white text-center py-2 uppercase mt-6">
            Post New
      </h1>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3 mt-4 ml-6">
      {postnew.map((post) => (
        <div
          class="w-[300px] rounded-md border bg-white dark:bg-gray-800 shadow-lg transition-colors duration-500"
          key={post.id}
        >
          <img
            src={imageURL + "/posts/" + post.thumbnail}
            className="card-img-top"
            alt={post.image}
          />
          <div class="p-4">
            <h1 class="inline-flex items-center text-lg font-semibold text-gray-900 dark:text-gray-100">
              About Us &nbsp;
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="h-4 w-4"
              >
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </h1>
            <p class="mt-3 text-sm text-gray-600 dark:text-gray-400">
              {post.title}
            </p>
            <Link to={`post/` + post.topic_id} className="text-blue-500 hover:underline">
                  Xem chi tiết
                </Link>
          </div>
        </div>
      ))}
    </div>
    </>
  );
};

export default PostNew;
