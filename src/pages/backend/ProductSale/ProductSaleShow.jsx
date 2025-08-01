import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductSaleService from "../../../services/ProductSaleServices";
import { imageURL } from "../../../constants";

const ProductSaleShow = () => {
  const [productsale, setProductSale] = useState({});
  const { id } = useParams();

  useEffect(() => {
    (async () => {
      const data = await ProductSaleService.getById(id);
      setProductSale(data.productsale);
    })();
  }, [id]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <section style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "16px", backgroundColor: "#f9f9f9" }}>
        <div style={{ display: "flex", marginBottom: "12px", padding: "8px", borderBottom: "1px solid #ccc" }}>
          <div style={{ flex: "1", fontWeight: "bold" }}>ID:</div>
          <div style={{ flex: "2" }}>{productsale.id}</div>
        </div>
        <div style={{ display: "flex", marginBottom: "12px", padding: "8px", borderBottom: "1px solid #ccc" }}>
          <div style={{ flex: "1", fontWeight: "bold" }}>ProductSale Name:</div>
          <div style={{ flex: "2" }}>{productsale.name}</div>
        </div>
        <div style={{ display: "flex", marginBottom: "12px", padding: "8px", borderBottom: "1px solid #ccc" }}>
          <div style={{ flex: "1", fontWeight: "bold" }}>Link:</div>
          <div style={{ flex: "2" }}>{productsale.link}</div>
        </div>
        <div style={{ display: "flex", marginBottom: "12px", padding: "8px", borderBottom: "1px solid #ccc" }}>
          <div style={{ flex: "1", fontWeight: "bold" }}>Image:</div>
          <div style={{ flex: "2" }}>
            <img
              src={imageURL + "/productsales/" + productsale.image}
              alt={productsale.image}
              style={{ width: "200px", marginTop: "8px", border: "1px solid #ccc" }}
            />
          </div>
        </div>
        <div style={{ display: "flex", marginBottom: "12px", padding: "8px", borderBottom: "1px solid #ccc" }}>
          <div style={{ flex: "1", fontWeight: "bold" }}>Position:</div>
          <div style={{ flex: "2" }}>{productsale.position}</div>
        </div>
        <div style={{ display: "flex", marginBottom: "12px", padding: "8px", borderBottom: "1px solid #ccc" }}>
          <div style={{ flex: "1", fontWeight: "bold" }}>Description:</div>
          <div style={{ flex: "2" }}>{productsale.description}</div>
        </div>
        <div style={{ display: "flex", marginBottom: "12px", padding: "8px", borderBottom: "1px solid #ccc" }}>
          <div style={{ flex: "1", fontWeight: "bold" }}>Status:</div>
          <div style={{ flex: "2", color: productsale.status === 1 ? "green" : "red" }}>
            {productsale.status === 1 ? "Active" : "Inactive"}
          </div>
        </div>
        <div style={{ display: "flex", padding: "8px" }}>
          <div style={{ flex: "1", fontWeight: "bold" }}>Created At:</div>
          <div style={{ flex: "2" }}>{productsale.created_at}</div>
        </div>
      </section>
    </div>
  );
};

export default ProductSaleShow;
