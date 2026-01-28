import React from "react";
import "./styles.css";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Docs from "./screens/Docs/Docs";
import Board from "./screens/Board/Board";
import NotFound from "./components/NotFound/Notfound";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      errorElement: <NotFound />,
      children: [
        {
          path: "docs",

          element: <Docs />,
        },
        {
          index: true,
          element: <Navigate to="/docs" replace />,
        },
        {
          path: "docs/:pageId",
          element: <Docs />,
        },
        {
          path: "/board",
          element: <Board />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
}

export default App;
