import React, { useEffect, useState } from "react";
import Logo from "../../asset/image/logocuoi.png";
import PostServices from "../../services/PostServices";
import { useParams } from "react-router-dom";
const GioiThieu = () => {
  const [post, setPost] = useState({});
  const { slug } = useParams();
  console.log(slug);
  useEffect(() => {
    (async () => {
      const data = await PostServices.getPostPage(slug);
      setPost(data.post);
      console.log(data);
    })();
  }, [slug]);
  return (
    <div className="jewelry-introduction container mb-3">
      <div>
        <div>
          <h3 class="widgettilte">{post?.title}</h3>
          <div>
            <img
              src={Logo}
              style={{ width: "150px" }}
              alt={`/gioi-thieu/${post?.slug}`}
            />
          </div>
          <i class="pt-1">{post?.description}</i>
        </div>
      </div>
    </div>
  );
};

export default GioiThieu;
