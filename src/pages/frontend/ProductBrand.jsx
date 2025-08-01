import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import ProductServices from '../../services/ProductServices';
import ProductCard from './ProductCard';

const ProductBrand = () => {
    const [productbrand, setProductBrand] = useState([]);
    const { slug } = useParams();
  
    useEffect(() => {
      (async () => {
        const data = await ProductServices.getListProductBrand(slug);
        setProductBrand(data.products);
        console.log(productbrand);
        //console.log(data.message);
      })();
    }, [slug]);
  return (
    <>
      <div className="container mx-auto p-6">
          {productbrand &&
            productbrand.length > 0 &&
            productbrand.map((product) => {
              return (
                <div
                  key={product.id}
                >
                  <ProductCard product={product} />
                </div>
              );
            })}
      </div>
    </>
  )
}

export default ProductBrand