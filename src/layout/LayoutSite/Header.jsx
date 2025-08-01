import React from "react";
import Logo from "../../asset/image/logocuoi.png";
import { ShoppingCartIcon } from "@heroicons/react/outline";
// import { Link } from 'react-router-dom';
import MainMenu from "./MainMenu";

const Header = () => {
  return (
    <header>
      <div className="bg-gray-600 p-2 text-white">
        <div className="container mx-auto py-2">
          <div className="flex flex-row justify-between items-center">
            <div className="basis-4/12 md:basis-4/12">
              <img src={Logo} style={{ width: "150px" }} alt="logo" />{" "}
            </div>
            {/* <div className="basis-6/12 md:basis-6/12">
                <ul className="flex flex-row justify-between">
                  <li>
                    <Link className="link-item">Trang chu</Link>
                  </li>
                  <li>
                    <Link className="link-item">San pham</Link>
                  </li>
                  <li>
                    <Link className="link-item">Gioi thieu</Link>
                  </li>
                  <li>
                    <Link className="link-item">Bai viet</Link>
                  </li>
                </ul>
              </div> */}
            <MainMenu />
            <div className="relative flex items-center w-1/3 pl-5">
              <input
                type="text"
                placeholder="Nhập nội dung tìm kiếm"
                className="w-full border border-gray-300 rounded-full py-2 px-4 text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
              <button className="absolute right-2 text-gray-600 hover:text-gray-800">
                <button className="bg-green-800  text-white rounded-full p-2.5 shadow-md hover:bg-red-700 transition duration-300 ease-in-out">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    class="size-3"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                    />
                  </svg>
                </button>
              </button>
            </div>
            <div className="basis-2/12 md:basis-2/12 flex flex-row justify-end">
              <div className="ml-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="size-6"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                  />
                </svg>
              </div>
              <div className="relative ml-5">
                <ShoppingCartIcon className="w-5 h-5 text-gray-600 hover:text-gray-800 transition duration-300" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
export default Header;
