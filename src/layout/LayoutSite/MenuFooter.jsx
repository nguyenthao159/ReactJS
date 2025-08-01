import React, { useEffect, useState } from "react";
import MenuService from "../../services/MenuServices";
import { Link } from "react-router-dom";

const MenuFooter = () => {
  const [menufooter, setMenuFooter] = useState([]);

  useEffect(() => {
    (async () => {
      const data = await MenuService.getListMenu("mainmenu", 0);
      setMenuFooter(data.menus);
    })();
  }, []);

  return (
    <div className="links">
      <ul className="space-y-2">
        {menufooter &&
          menufooter.length > 0 &&
          menufooter.map((menu) => (
            <li key={menu.id}>
              {" "}
              {/* Add key prop here */}
              <Link
                className="hover:underline"
                to={menu.link}
                onClick={() => window.scrollTo(0, 0)}
              >
                {menu.name}
              </Link>
            </li>
          ))}
      </ul>
    </div>
  );
};

export default MenuFooter;
