import React, { useEffect, useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { IoArrowBack } from "react-icons/io5";
import { Link, useParams } from "react-router-dom";
import CategoryService from "../../../services/CategoryServices";

const CategoryShow = () => {
  const { id } = useParams();
  const [category, setCategorys] = useState([]);
  useEffect(() => {
    (async () => {
      const result = await CategoryService.show(id);
      setCategorys(result.category);
    })();
  }, [id]);

  return (
    <div className="card">
      <div className="card-header">
        <div className="row">
          <div className="col-md-6">
            <strong>Chi tiết sản phẩm</strong>
          </div>
          <div className="col-md-6 text-end">
            <Link
              to="/admin/category"
              className="btn btn-sm btn-primary"
              style={{ marginRight: "12px" }}
            >
              <IoArrowBack className="fs-5" style={{ marginRight: "8px" }} />
              Quay lại
            </Link>
            <Link
              to={`/admin/category/edit/${id}`}
              className="btn btn-sm btn-success"
            >
              <FaRegEdit className="fs-5" style={{ marginRight: "8px" }} />
              Chỉnh sửa
            </Link>
          </div>
        </div>
      </div>
      <div className="card-body">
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
              <td>{category.id}</td>
            </tr>
            
            <tr>
              <td>Tên</td>
              <td>{category.name}</td>
            </tr>
            <tr>
              <td>Slug</td>
              <td>{category.slug}</td>
            </tr>
            <tr>
              <td>Ảnh</td>
              <td>
                <img
                  src={`$categorys/${category.image}`}
                  alt=""
                  className="img-fluid"
                  style={{ height: "90px" }}
                />
              </td>
            </tr>
            
            <tr>
              <td>Description</td>
              <td>{category.description}</td>
            </tr>
            
            <tr>
              <td>Created at</td>
              <td>{category.created_at}</td>
            </tr>
            <tr>
              <td>Created by</td>
              <td>{category.created_by}</td>
            </tr>
            <tr>
              <td>Updated at</td>
              <td>{category.updated_at}</td>
            </tr>
            <tr>
              <td>Updated by</td>
              <td>{category.updated_by || "Null"}</td>
            </tr>
            <tr>
              <td>Status</td>
              <td>{category.status}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CategoryShow;
