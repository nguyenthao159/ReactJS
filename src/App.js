import { useRoutes } from "react-router-dom";
import NotFound from "../src/pages/NotFound";
import LayoutAdmin from "../src/layout/LayoutAdmin";
import LayouSite from "../src/layout/LayoutSite";
import Routers from "./routers";

function App() {
  const { RouterSite, RouterAdmin } = Routers;
  let element = useRoutes([
    {
      path: "/",
      element: <LayouSite />,
      children: RouterSite,
    },
    {
      path: "/admin",
      element: <LayoutAdmin />,
      children: RouterAdmin,
    },
    {
      path: "*",
      element: <NotFound />,
    },
  ]);

  return element;
}

export default App;
