import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import BrandService from "../../../services/BrandServices";

import { FaTrash } from "react-icons/fa";
const BrandShow = () => {
  const { id } = useParams();
  const [brand, setBrand] = useState({});
  useEffect(() => {
    (async () => {
      const {res} = await BrandService.show(id);
      setBrand(res.brand);
    })();
  }, [id]);

  return (
    <div className="card">
      <div className="card-header">
        <div className="row">
          <div className="col-md-6">
            <strong>Quản lí thương hiệu</strong>
          </div>
          <div className="col-md-6 text-end">
            <Link to="/" className="btn btn-sm btn danger">
              <FaTrash />
              Thùng rác
            </Link>
          </div>
        </div>
      </div>
      <div className="card-body"></div>

      <table className="table table-bordered">
          <thead>
            <tr>
              <th style={{ width: "200px" }}>Thuộc tính</th>
              <th>Giá trị</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Id</td>
              <td>{brand.id}</td>
            </tr>
            <tr>
              <td>Tên</td>
              <td>{brand.name}</td>
            </tr>
            <tr>
              <td>Slug</td>
              <td>{brand.slug}</td>
            </tr>
            <tr>
              <td>Ảnh</td>
              <td>
                <img
                  src={`$brands/${brand.image}`}
                  alt=""
                  className="img-fluid"
                  style={{ height: "90px" }}
                />
              </td>
            </tr>
          
            <tr>
              <td>Sort order</td>
              <td>{brand.sort_order}</td>
            </tr>
            <tr>
              <td>Description</td>
              <td>{brand.description}</td>
            </tr>
            <tr>
              <td>Created at</td>
              <td>{brand.created_at}</td>
            </tr>
            <tr>
              <td>Created by</td>
              <td>{brand.created_by}</td>
            </tr>
            <tr>
              <td>Updated at</td>
              <td>{brand.updated_at}</td>
            </tr>
            <tr>
              <td>Updated by</td>
              <td>{brand.updated_by || "Null"}</td>
            </tr>
            <tr>
              <td>Status</td>
              <td>{brand.status}</td>
            </tr>
          </tbody>
        </table>
        </div>
        );
        };
        export default BrandShow;
