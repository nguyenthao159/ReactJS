
import ProductCreate from "../pages/backend/Product/ProductCreate.jsx";
import { ProductEdit, ProductList, ProductShow } from "../pages/backend/Product";
import { OrderEdit, OrderList } from "../pages/backend/Order";
import OrderDetail from "../pages/backend/OrderDetail/OrderDetail.jsx";
import  { PostEdit, PostList } from '../pages/backend/Post'
import PostCreate from "../pages/backend/Post/PostCreate.jsx";
import ContactEdit from "../pages/backend/Contact/ContactEdit.jsx";
import {CategoryEdit,CategoryList} from "../pages/backend/Category";
import BannerList from "../pages/backend/Banner/BannerList.jsx";
import BannerEdit from "../pages/backend/Banner/BannerEdit.jsx";
import BrandEdit from "../pages/backend/Brand/BrandEdit.jsx";
import BrandList from "../pages/backend/Brand/BrandList.jsx";
import ContactList from "../pages/backend/Contact/ContactList.jsx";
import UserList from "../pages/backend/User/UserList.jsx";
import UserEdit from "../pages/backend/User/UserEdit.jsx";
import TopicList from "../pages/backend/Topic/TopicList.jsx";
import TopicEdit from "../pages/backend/Topic/TopicEdit.jsx";
import MenuList from "../pages/backend/Menu/MenuList.jsx";
import MenuEdit from "../pages/backend/Menu/MenuEdit.jsx";
import CategoryShow from "../pages/backend/Category/CategoryShow.jsx";
import BannerShow from "../pages/backend/Banner/BannerShow.jsx";
import BrandShow from "../pages/backend/Brand/BrandShow.jsx";
import ContactShow from "../pages/backend/Contact/ContactShow.jsx";
import MenuShow from "../pages/backend/Menu/MenuShow.jsx";
import OrderShow from "../pages/backend/Order/OrderShow.jsx";
import PostShow from "../pages/backend/Post/PostShow.jsx";
import TopicShow from "../pages/backend/Topic/TopicShow.jsx";
import UserShow from "../pages/backend/User/UserShow.jsx";
import ConfigList from "../pages/backend/Config/ConfigList.jsx";
import Dashboard from "../pages/backend/Dashboard/index.js";
import OrderDetailEdit from "../pages/backend/OrderDetail/OrderDetailEdit.jsx";
import ProductSaleList from "../pages/backend/ProductSale/ProductSaleList.jsx";
import ProductSaleShow from "../pages/backend/ProductSale/ProductSaleShow.jsx";
import ProductStoreList from "../pages/backend/ProductStore/ProductStoreList.jsx";
import ProductStoreShow from "../pages/backend/ProductStore/ProductStoreShow.jsx";
import ProductSaleCreate from "../pages/backend/ProductSale/ProductSaleCreate.jsx";
const RouterAdmin =[
    {
        path: "product/create",
        element: <ProductCreate/>,
    },
    {
        path: "productsale/create",
        element: <ProductSaleCreate/>,
    },
    {
        path: "/admin",
        element:<Dashboard/>,
    },
    {
        path: "product/edit/:id",
        element: <ProductEdit/>,
    },
    {
        path: "product/show/:id",
        element: <ProductShow/>,
    },
    {
        path: "productsale",
        element: <ProductSaleList/>,
    },
    {
        path: "productsale/show/:id",
        element: <ProductSaleShow/>,
    },
    {
        path: "productstore",
        element: <ProductStoreList/>,
    },
    {
        path: "productstore/show/:id",
        element: <ProductStoreShow/>,
    },
    {
        path: "product",
        element: <ProductList/>,
    },
    {
        path: "category",
        element: <CategoryList/>,
    },
    {
        path: "category/show/:id",
        element: <CategoryShow/>,
    },
    {
        path: "category/edit/:id",
        element: <CategoryEdit/>,
    },
    {
        path: "banner",
        element:<BannerList/>
    },
    {
        path: "banner/edit/:id",
        element:<BannerEdit/>
    },
    {
        path: "banner/show/:id",
        element:<BannerShow/>
    },
    {
        path:"brand",
        element:<BrandList/>,
    },
    {
        path:"brand/edit/:id",
        element:<BrandEdit/>,
    },
    {
        path:"brand/show/:id",
        element:<BrandShow/>,
    },
    {
        path:"contact",
        element:<ContactList/>,
    },
    {
        path:"contact/edit/:id",
        element:<ContactEdit/>,
    },
    {
        path:"contact/show/:id",
        element:<ContactShow/>,
    },
    {
        path:"menu",
        element:<MenuList/>,
    },
    {
        path:"menu/edit/:id",
        element:<MenuEdit/>,
    },
    {
        path:"menu/show/:id",
        element:<MenuShow/>,
    },
    {
        path:"order",
        element:<OrderList/>,
    },
    {
        path:"order/edit/:id",
        element:<OrderEdit/>,
    },
    {
        path:"order/show/:id",
        element:<OrderShow/>,
    },
    {
        path:"orderdetail",
        element:<OrderDetail/>,
    },
    {
        path:"orderdetail/edit/:id",
        element:<OrderDetailEdit/>,
    },
    {
        path:"post/create",
        element:<PostCreate/>,
    },
    {
        path:"post",
        element:<PostList/>,
    },
    {
        path:"post/edit/:id",
        element:<PostEdit/>,
    },
    {
        path:"post/show/:id",
        element:<PostShow/>,
    },
    {
        path:"topic",
        element:<TopicList/>,
    },
    {
        path:"topic/edit/:id",
        element:<TopicEdit/>,
    },
    {
        path:"topic/show/:id",
        element:<TopicShow/>,
    },
    {
        path:"user",
        element:<UserList/>,
    },
    {
        path:"user/edit/:id",
        element:<UserEdit/>,
    },
    {
        path:"user/show/:id",
        element:<UserShow/>,
    },
    {
        path:"config",
        element:<ConfigList/>,
    },
    {
        path:"admin",
        element:<Dashboard/>
    }

];
export default RouterAdmin;