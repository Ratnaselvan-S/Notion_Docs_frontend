import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <div className="relative h-16 flex items-center px-6 border-b-1 border-gray-200">
      <h2 className="text-2xl font-medium">My Workspace</h2>

      <div className="absolute left-1/2 transform -translate-x-1/2 flex gap-4 border-1 bg-[#f9f9f9] border-gray-200 p-1 rounded-xl ">
        <NavLink
          to="/docs"
          className={({ isActive }) => {
            return `px-6 py-2  rounded-md font-medium ${isActive ? "bg-white text-black drop-shadow-[0_0px_3px_rgba(0,0,0,0.12)] shadow-lg" : "text-gray-500 hover:text-black"}`;
          }}
        >
          Docs
        </NavLink>
        <NavLink
          to="/board"
          className={({ isActive }) => {
            return `px-6 py-2 rounded-md  font-medium ${isActive ? "bg-white text-black drop-shadow-[0_0px_3px_rgba(0,0,0,0.12)] shadow-lg" : "text-gray-500 hover:text-black"}`;
          }}
        >
          Board
        </NavLink>
      </div>

      <div className="ml-auto"> {/* profile/avatar here */}</div>
    </div>
  );
};

export default Header;
