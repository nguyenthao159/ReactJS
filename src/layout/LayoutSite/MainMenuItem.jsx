import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MenuService from "../../services/MenuServices";

const MainMenuItem = (props) => {
  const { menu } = props;
  const [mainMenuSub, setMainMenuSub] = useState([]);
  const [isOpen, setIsOpen] = useState(false); // State to control submenu visibility

  useEffect(() => {
    (async () => {
      const data = await MenuService.getListMenu("mainmenu", menu.id);
      setMainMenuSub(data.menus);
    })();
  }, [menu.id]);

  // Toggle submenu visibility on click
  const toggleSubmenu = () => setIsOpen((prev) => !prev);

  return (
    <li className="relative">
      {mainMenuSub && mainMenuSub.length > 0 ? (
        <>
          <button
            onClick={toggleSubmenu}
            className="block w-full text-left px-6 py-3 text-gray-800 font-semibold hover:text-white transition-colors duration-300"
          >
            {menu.name}
          </button>
          {isOpen && (
            <ul className="absolute left-0 bg-white border rounded-lg shadow-lg transition-all duration-300 ease-in-out">
              {mainMenuSub.map((menusub, index) => (
                <li key={index} className="border-b last:border-b-0">
                  <Link
                    to={menusub.link}
                    className="block px-6 py-3 text-gray-600 hover:bg-blue-100 hover:text-white transition-colors duration-300"
                  >
                    {menusub.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </>
      ) : (
        <Link
          to={menu.link}
          className="block px-6 py-3 text-gray-800 font-semibold hover:text-white transition-colors duration-300"
        >
          {menu.name}
        </Link>
      )}
    </li>
  );
};

export default MainMenuItem;
