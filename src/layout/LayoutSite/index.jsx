import React from "react";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";
const LayoutSite = () => {
  return (
    <main className="bg-slate-50">
      <div className="">
        <Header />
        <section className="maicontent my-3 flex-1">
          <Outlet />
        </section>
      </div>
      <Footer />
    </main>
  );
};

export default LayoutSite;