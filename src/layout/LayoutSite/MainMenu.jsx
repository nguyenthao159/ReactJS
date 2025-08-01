import React, { useEffect, useState } from "react";
import MenuService from "../../services/MenuServices";
import MainMenuItem from "./MainMenuItem";

const MainMenu = () => {
  const [mainmenus, setMainMenus] = useState([]);

  useEffect(() => {
    (async () => {
      const data = await MenuService.getListMenu("mainmenu", 0);
      setMainMenus(data.menus);
    })();
  }, []);

  return (
    <nav className="navbar">
      <ul className="menu flex space-x-4 text-white font-bold ">
        {mainmenus &&
          mainmenus.length > 0 &&
          mainmenus.map((menu, index) => (
            <MainMenuItem menu={menu} key={index} />
          ))}
      </ul>
    </nav>
  );
};

export default MainMenu;