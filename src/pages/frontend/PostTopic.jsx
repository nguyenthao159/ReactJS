import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { imageURL } from "../../constants";
import PostServices from "../../services/PostServices";

const PostTopic = () => {
  const [postall, SetPostTopic] = useState([]);
  const { slug } = useParams();
  const [topic, setTopic] = useState({});
  useEffect(() => {
    (async () => {
      const data = await PostServices.getPostTopic(2);
      setTopic(data.posts);
    })();
  }, [slug]);
 
  return (
    <div className="post-new-list">
      <h2 className="text-center">Tất cả Chủ Đề</h2>
      <div className="post-grid">
        {postall &&
          postall.length > 0 &&
          postall.map((post, index) => (
            <div key={index} className="post-card">
              <Link
                to={`tin-tuc/${post.id}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <img
                  src={`${imageURL}/posts/${post.thumbnail}`}
                  alt={post.image}
                  className="post-image"
                />
                <h3>{post.title}</h3>
                <h4>{post.content}</h4>
              </Link>
            </div>
          ))}
      </div>
    </div>
  );
};

export default PostTopic;