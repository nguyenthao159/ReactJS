import React, { useEffect, useState } from "react";
import ProductService from "../../services/ProductServices";
import ProductCard from "./ProductCard";
import { useParams } from "react-router-dom";
import CategoryServices from "../../services/CategoryServices";
const ProductCategory = () => {
  const { slug } = useParams();
  const [productcates, setProductCategory] = useState([]);
  const [category, setCategorys] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await CategoryServices.getAllCategory();
        setCategorys(data.categorys || []);
      } catch (error) {
        console.error("Unable to fetch categories:", error);
        setError("Unable to fetch categories");
      }
    };
    fetchCategories();
  }, []);
  const cateId = category.find((item) => item.slug === slug)?.id;
  useEffect(() => {
    (async () => {
      const response = await ProductService.getListProductCate(12);
      setProductCategory(response.data.products);
    })();
  }, [cateId]);
  return (
    <div className="new_collect">
      <div className="container">
        <h1 className="text-success text-uppercase text-black mb-4">
          Sản phẩm theo danh mục
        </h1>
        <div className="row">
          {productcates &&
            productcates.length > 0 &&
            productcates.map((product, index) => {
              return (
                <div className="col-md-3" key={index}>
                  <ProductCard product={product} />
                </div>
              );
            })}
        </div>
        <div className="row mt-5">
          <div className="col-12 text-center">
            <button className="btn btn-success px-5">Xem thêm sản phẩm</button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProductCategory;