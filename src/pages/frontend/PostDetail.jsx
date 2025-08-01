import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import PostServices from "../../services/PostServices";
import { imageURL } from "../../constants";

const PostDetail = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);

  useEffect(() => {
    const fetchPostDetail = async () => {
      try {
        const data = await PostServices.getPostDetail(slug, 3); 
        setPost(data.posts);
        setRelatedPosts(data.data.postothers);
      } catch (error) {
        console.error("Error fetching post detail:", error);
      }
    };

    fetchPostDetail();
  }, [slug]);

  if (!post) {
    return <div className="text-center text-gray-500">Loading...</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden max-w-2xl mx-auto mb-8">
        <div className="flex flex-col md:flex-row items-start p-6"  key={post.id}>
          <img
            src={`${imageURL}/posts/${post.thumbnail}`}
            alt={post.image}
            className="w-full md:w-1/3 h-auto rounded-md mb-4 md:mb-0 md:mr-6"
          />
          <div className="flex-1">
            <h5 className="text-2xl font-semibold text-gray-800 mb-4">{post.title}</h5>
            <p className="text-gray-700 leading-relaxed">{post.content}</p>
          </div>
        </div>
      </div>
      
      <h4 className="text-xl font-semibold text-gray-800 mb-4">Các bài viết khác</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {relatedPosts.map((relatedPost, index) => (
          <div className="bg-white shadow rounded-lg overflow-hidden" key={index}>
            <div className="p-4">
              <h5 className="text-lg font-semibold text-gray-800 mb-2">{relatedPost.title}</h5>
              <img
            src={`${imageURL}/posts/${post.thumbnail}`}
            alt={post.image}
            className="w-full md:w-1/3 h-auto rounded-md mb-4 md:mb-0 md:mr-6"
          />
              <p className="text-gray-600 mb-4">{relatedPost.description}</p>
              <Link
                to={`/post/${relatedPost.id}`}
                className="text-blue-500 hover:underline"
              >
                Xem chi tiết
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostDetail;
