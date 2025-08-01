import Home from "../pages/frontend/Home";
import ProductCategory from "../pages/frontend/ProductCategory";
import ProductBrand from "../pages/frontend/ProductBrand";
import ProductDetail from "../pages/frontend/ProductDetail";
import ProductAll from "../pages/frontend/ProductAll";
import PostAll from "../pages/frontend/PostAll";
import PostDetail from "../pages/frontend/PostDetail";
import PostTopic from "../pages/frontend/PostTopic";
import GioiThieu from "../pages/frontend/Gioithieu";
import Contact from "../pages/frontend/Contact";
const RouterSite =[
    {
        index:true,
        element:<Home/>,
    },
    {
        path:"san-pham",
        element:<ProductAll/>
    },
    {
        path:"danh-muc/:slug",
        element: <ProductCategory/>
    },
    {
        path:"danh-muc",
        element: <ProductCategory/>
    },
    {
        path:"thuong-hieu/:slug",
        element:<ProductBrand/>
    },
    {
        path: "san-pham/:slug",
        element: <ProductDetail/>
    },
    {
        path: "post",
        element: <PostAll/>
    },
    {
        path: "post/:slug",
        element: <PostDetail/>
    },
    {
        path: "tin-tuc",
        element: <PostTopic/>
    },
    {
        path: "/trang-don/:slug",
        element: <GioiThieu/>
    },
    {
        path: "lien-he",
        element: <Contact/>
    },
    
];
export default  RouterSite;