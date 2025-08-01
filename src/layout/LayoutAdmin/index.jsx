import React from "react";
import { Outlet } from "react-router-dom";
import Footer from "./Footer.jsx";
import Header from "./Header.jsx";

const LayoutAdmin = () => {
  return (
    <main className="bg-slate-50">
      <div className="flex gap-x-5">
        <Header />
        <section className="maicontent my-3 flex-1">
          <Outlet />
        </section>
      </div>
      <Footer />
    </main>
  );
};

export default LayoutAdmin;
