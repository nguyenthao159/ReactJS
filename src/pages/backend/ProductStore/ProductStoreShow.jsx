import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductStoreService from "../../../services/ProductStoreSevices";
import { imageURL } from "../../../constants";

const ProductStoreShow = () => {
  const [productstore, setProductStore] = useState({});
  const { id } = useParams();

  useEffect(() => {
    (async () => {
      const data = await ProductStoreService.getById(id);
      setProductStore(data.productstore);
    })();
  }, [id]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <section style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "16px", backgroundColor: "#f9f9f9" }}>
        <div style={{ display: "flex", marginBottom: "12px", padding: "8px", borderBottom: "1px solid #ccc" }}>
          <div style={{ flex: "1", fontWeight: "bold" }}>ID:</div>
          <div style={{ flex: "2" }}>{productstore.id}</div>
        </div>
        <div style={{ display: "flex", marginBottom: "12px", padding: "8px", borderBottom: "1px solid #ccc" }}>
          <div style={{ flex: "1", fontWeight: "bold" }}>ProductStore Name:</div>
          <div style={{ flex: "2" }}>{productstore.name}</div>
        </div>
        <div style={{ display: "flex", marginBottom: "12px", padding: "8px", borderBottom: "1px solid #ccc" }}>
          <div style={{ flex: "1", fontWeight: "bold" }}>Link:</div>
          <div style={{ flex: "2" }}>{productstore.link}</div>
        </div>
        <div style={{ display: "flex", marginBottom: "12px", padding: "8px", borderBottom: "1px solid #ccc" }}>
          <div style={{ flex: "1", fontWeight: "bold" }}>Image:</div>
          <div style={{ flex: "2" }}>
            <img
              src={imageURL + "/productstores/" + productstore.image}
              alt={productstore.image}
              style={{ width: "200px", marginTop: "8px", border: "1px solid #ccc" }}
            />
          </div>
        </div>
        <div style={{ display: "flex", marginBottom: "12px", padding: "8px", borderBottom: "1px solid #ccc" }}>
          <div style={{ flex: "1", fontWeight: "bold" }}>Position:</div>
          <div style={{ flex: "2" }}>{productstore.position}</div>
        </div>
        <div style={{ display: "flex", marginBottom: "12px", padding: "8px", borderBottom: "1px solid #ccc" }}>
          <div style={{ flex: "1", fontWeight: "bold" }}>Description:</div>
          <div style={{ flex: "2" }}>{productstore.description}</div>
        </div>
        <div style={{ display: "flex", marginBottom: "12px", padding: "8px", borderBottom: "1px solid #ccc" }}>
          <div style={{ flex: "1", fontWeight: "bold" }}>Status:</div>
          <div style={{ flex: "2", color: productstore.status === 1 ? "green" : "red" }}>
            {productstore.status === 1 ? "Active" : "Inactive"}
          </div>
        </div>
        <div style={{ display: "flex", padding: "8px" }}>
          <div style={{ flex: "1", fontWeight: "bold" }}>Created At:</div>
          <div style={{ flex: "2" }}>{productstore.created_at}</div>
        </div>
      </section>
    </div>
  );
};

export default ProductStoreShow;
