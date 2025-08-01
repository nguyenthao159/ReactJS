import { useEffect, useState } from "react";
import BrandServices from "../../services/BrandServices";
import CategoryServices from "../../services/CategoryServices";
import ProductServices from "../../services/ProductServices";
import ProductCard from "./ProductCard";

const ProductAll = () => {
  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortBy, setSortBy] = useState("created_at");
  const [sortOrder, setSortOrder] = useState("DESC");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  // Fetch brands
  useEffect(() => {
    const fetchListBrand = async () => {
      try {
        const data = await BrandServices.getListBrand();
        setBrands(data.brands || []);
      } catch (error) {
        console.error("Unable to fetch brand list:", error);
        setError("Unable to fetch brand list");
      }
    };
    fetchListBrand();
  }, []);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const {data}  = await CategoryServices.getAllCategory();
        setCategories(data.categorys || []);
      } catch (error) {
        console.error("Unable to fetch categories:", error);
        setError("Unable to fetch categories");
      }
    };
    fetchCategories();
  }, []);

  // Fetch products
  const getListProductsAll = async (page = 1, limit = 8) => {
    try {
      const response = await ProductServices.getListProductsAll(
        page,
        limit,
        sortBy,
        sortOrder,
        priceMin,
        priceMax,
        selectedBrand,
        selectedCategory
      );
      setProducts(response.products || []);
    } catch (error) {
      console.error("Unable to fetch product list:", error);
      setError("Unable to fetch product list");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getListProductsAll();
  }, [sortBy, sortOrder, priceMin, priceMax, selectedBrand, selectedCategory]);

  if (loading) return <div className="text-center text-xl text-gray-600">Loading...</div>;
  if (error) return <div className="text-center text-red-600">{error}</div>;

  return (
    <div className="container mx-auto p-6">
           <h1 className="font-bold bg-gray-500 text-white text-center py-2 uppercase">
           All Products</h1>
      <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Sort and Filter Options */}
        <div className="flex flex-col items-start space-y-4">
          <div className="flex items-center space-x-2">
            <label className="text-gray-700">Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded p-2 text-gray-700"
            >
              <option value="created_at">Created Date</option>
              <option value="price">Price</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <label className="text-gray-700">Order:</label>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="border border-gray-300 rounded p-2 text-gray-700"
            >
              <option value="ASC">Ascending</option>
              <option value="DESC">Descending</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <label className="text-gray-700">Min Price:</label>
            <input
              type="number"
              value={priceMin}
              onChange={(e) => setPriceMin(e.target.value)}
              className="border border-gray-300 rounded p-2"
              placeholder="Min Price"
            />
          </div>
          <div className="flex items-center space-x-2">
            <label className="text-gray-700">Max Price:</label>
            <input
              type="number"
              value={priceMax}
              onChange={(e) => setPriceMax(e.target.value)}
              className="border border-gray-300 rounded p-2"
              placeholder="Max Price"
            />
          </div>
          <div className="flex items-center space-x-2">
            <label className="text-gray-700">Brand:</label>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="border border-gray-300 rounded p-2 text-gray-700"
            >
              <option value="">All Brands</option>
              {brands &&
                  brands.length > 0 &&
                  brands.map((brand) => (
                    <option key={brand.id} value={brand.id}>
                      Sau: {brand.name}
                    </option>
                  ))}
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <label className="text-gray-700">Category:</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="border border-gray-300 rounded p-2 text-gray-700"
            >
              <option value="">All Categories</option>
              {categories &&
                  categories.length > 0 &&
                  categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      Sau: {category.name}
                    </option>
                  ))}
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductAll;
