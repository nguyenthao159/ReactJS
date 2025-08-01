import React, { useEffect, useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { IoArrowBack } from "react-icons/io5";
import { Link, useParams } from "react-router-dom";
import BannerService from "../../../services/BannerServices";
import { imageURL } from "../../../constants";

const BannerShow = () => {
  const { id } = useParams();
  const [banner, setBanners] = useState([]);
  useEffect(() => {
    (async () => {
      const {data} = await BannerService.show(id);
      setBanners(data.banner);
    })();
  }, [id]);
  return (
    <div className="bg-white shadow-md rounded-lg p-6">
      <div className="border-b pb-4 mb-6">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold">Chi tiết sản phẩm</h2>
          <div className="space-x-3">
            <Link
              to="/admin/banner"
              className="inline-flex items-center px-3 py-1.5 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
            >
              <IoArrowBack className="text-lg mr-2" />
              Quay lại
            </Link>
            <Link
              to={`/admin/banner/edit/${id}`}
              className="inline-flex items-center px-3 py-1.5 bg-green-500 text-white text-sm rounded hover:bg-green-600"
            >
              <FaRegEdit className="text-lg mr-2" />
              Chỉnh sửa
            </Link>
          </div>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="py-2 px-4 font-medium text-gray-700">Thuộc tính</th>
              <th className="py-2 px-4 font-medium text-gray-700">Giá trị</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="py-2 px-4">Id</td>
              <td className="py-2 px-4">{banner.id}</td>
            </tr>
            <tr className="border-b">
              <td className="py-2 px-4">Tên</td>
              <td className="py-2 px-4">{banner.name}</td>
            </tr>
            <tr className="border-b">
              <td className="py-2 px-4">Ảnh</td>
              <td className="py-2 px-4">
                <img
                  src={`${imageURL}banners/${banner.image}`}
                  alt=""
                  className="h-24 object-cover"
                />
              </td>
            </tr>
            <tr className="border-b">
              <td className="py-2 px-4">Description</td>
              <td className="py-2 px-4">{banner.description}</td>
            </tr>
            <tr className="border-b">
              <td className="py-2 px-4">Position</td>
              <td className="py-2 px-4">{banner.position}</td>
            </tr>
            <tr className="border-b">
              <td className="py-2 px-4">Created at</td>
              <td className="py-2 px-4">{banner.created_at}</td>
            </tr>
            <tr className="border-b">
              <td className="py-2 px-4">Created by</td>
              <td className="py-2 px-4">{banner.created_by}</td>
            </tr>
            <tr className="border-b">
              <td className="py-2 px-4">Updated at</td>
              <td className="py-2 px-4">{banner.updated_at}</td>
            </tr>
            <tr className="border-b">
              <td className="py-2 px-4">Updated by</td>
              <td className="py-2 px-4">{banner.updated_by || "Null"}</td>
            </tr>
            <tr>
              <td className="py-2 px-4">Status</td>
              <td className="py-2 px-4">{banner.status}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BannerShow ;
