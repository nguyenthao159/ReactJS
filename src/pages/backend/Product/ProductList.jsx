import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaTrash, FaEdit, FaToggleOn, FaToggleOff } from "react-icons/fa";
import ProductService from "../../../services/ProductServices";
import { BiSolidShow } from "react-icons/bi";
import { IoAdd } from "react-icons/io5";
import { imageURL } from "../../../constants";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [isLoad, setIsLoad] = useState(false);

  useEffect(() => {
    (async () => {
      const data  = await ProductService.index();
      setProducts(data.products);
      console.log(data.message);
    })();
  }, [isLoad]);

  const handleChangeStatus = async (id) => {
    const result = await ProductService.status(id);
    if (result.status === true) {
      alert(result.message);
      setIsLoad(!isLoad);
    }
  };

  const handleDelete = async (id) => {
    const result = await ProductService.destroy(id);
    if (result.status === true) {
      alert(result.message);
      setIsLoad(!isLoad);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white shadow-md rounded-lg">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Quản Lí Sản Phẩm</h2>
        <Link
          to="/admin/product/create"
          className="btn btn-sm bg-green-500 text-white px-4 py-2 rounded-lg flex items-center hover:bg-green-600"
        >
          <IoAdd className="mr-2" />
          Thêm sản phẩm
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 bg-white">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-gray-300 px-4 py-2">#</th>
              <th className="border border-gray-300 px-4 py-2">Hình ảnh</th>
              <th className="border border-gray-300 px-4 py-2">Tên sản phẩm</th>
              <th className="border border-gray-300 px-4 py-2">
                Tên thương hiệu
              </th>
              <th className="border border-gray-300 px-4 py-2">Tên danh mục</th>
              <th className="border border-gray-300 px-4 py-2">Chức năng</th>
              <th className="border border-gray-300 px-4 py-2">ID</th>
            </tr>
          </thead>
          <tbody>
            {products &&
              products.length > 0 &&
              products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-100">
                  <td className="border border-gray-300 px-4 py-2 text-center">
                    <input type="checkbox" />
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-center">
                    {/* <img
                      style={{ width: "50px" }}
                      src={imageURL + "/products/" + product.images[0].thumbnail}
                      alt={product.image}
                    /> */}
                    
                          <img
                      style={{ width: "50px" }}
                      src={imageURL + "/products/" + product.images[0].thumbnail}
                      alt={product.image}/>
                      
                     
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {product.name}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {product.brandname}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {product.categoryname}
                  </td>
                  <td className=" px-4 py-2 text-center">
                    <div className="flex justify-center gap-2">
                      <button
                        className={`py-1 px-2 rounded-md  ${
                          product.status === 1 ? "bg-green-500" : "bg-red-500"
                        } text-white`}
                        onClick={() => handleChangeStatus(product.id)}
                      >
                        {product.status === 1 ? (
                          <FaToggleOn />
                        ) : (
                          <FaToggleOff />
                        )}
                      </button>
                      <Link
                        className="btn btn-sm  text-black btn btn-info"
                        to={`/admin/product/show/${product.id}`}
                      >
                        <BiSolidShow />
                      </Link>
                      <Link
                        className="btn btn-sm  text-black btn btn-info"
                        to={`/admin/product/edit/${product.id}`}
                      >
                        <FaEdit />
                      </Link>
                      <button
                        className="btn btn-sm bg-red-500 text-white "
                        onClick={() => handleDelete(product.id)}
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-center">
                    {product.id}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductList;
