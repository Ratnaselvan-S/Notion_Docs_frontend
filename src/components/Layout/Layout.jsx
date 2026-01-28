import React, { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import Header from "../Header/Header";
import SideBar from "../SideBar/SideBar";

const layout = () => {
  return (
    <div>
      <Header />

      <div className="flex h-screen ">
        <SideBar />
        <main className="flex-1 overflow-auto ">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default layout;
