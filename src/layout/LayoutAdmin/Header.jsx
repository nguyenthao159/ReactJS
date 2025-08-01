import React from "react";
import { Link } from "react-router-dom";
import { sidebarList } from "../../constants";

const Header = () => {
  return (
    <aside className="flex flex-row justify-center w-[275px]">
      <div className="h-screen bg-slate-400 w-full p-2">
        <div className="log">
          <h1 className="text-white text-center text-2x1">QUAN LY</h1>
        </div>
        <nav>
          <ul className="*my-1 *:flex *:flex-row *:justify-start *:items-center">
            {sidebarList.map((item, index) => (
              <li
                className="bg-slate-400 text-white hover:bg-red-300"
                key={index}
              >
                {item.icon}
                <Link className="py-1 px-2.5 rounded-md flex-1 capitalize" to={item.url}>
                  {item.title}
                </Link>
              </li>
            ))}
            <li>
              
            </li>
          </ul>
        </nav>
      </div>
    </aside>
  );
};
export default Header;
