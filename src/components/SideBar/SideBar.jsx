import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import createPage from "../../util/createPage";

const SideBar = () => {
  const [pagesData, setPagesData] = useState();
  const navigate = useNavigate();
  // in side bar first i need to use useeffect to get all the pages and populate in the component with link so when they click it should navigate to the page with id
  // when i click the new page it should create an unique id and with navugate to the new page with the link and also the sidebar should automatically update
  //  and one doubt in pending when and where can they update the title

  useEffect(() => {
    //
    const loadpage = () => {
      const pages = JSON.parse(localStorage.getItem("pages")) || [];
      setPagesData(pages);
    };

    loadpage();

    window.addEventListener("pagesUpdated", loadpage);
    return () => {
      window.removeEventListener("pagesUpdated", loadpage);
    };
  }, []);

  const handleNewPage = () => {
    navigate("/docs");
  };
  return (
    <div className="w-[15%] bg-[#f9f9f9] border-r-1 border-gray-200 p-2 ">
      <h2
        className="p-1.5  hover:bg-gray-200 rounded-md "
        onClick={handleNewPage}
      >
        + New Page
      </h2>
      {pagesData?.map((data) => (
        <NavLink
          to={"docs/" + data?.id}
          key={data?.id}
          className={({ isActive }) => {
            return `block w-[85%] mx-auto my-2 p-1.5 rounded-md ${
              isActive ? "bg-blue-500 text-white " : " hover:bg-gray-200"
            }`;
          }}
        >
          {data?.title}
        </NavLink>
      ))}
    </div>
  );
};

export default SideBar;
