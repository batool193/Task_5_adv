import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./pages/Auth/Login.tsx";
import Register from "./pages/Auth/Register.tsx";
import ListItems from "./pages/Dashboard/ListItems.tsx";
import Dashboard from "./pages/Dashboard/Dashboard.tsx";
import AddItem from "./pages/Dashboard/AddItem.tsx";
import axios from "axios";
import ShowItem from "./pages/Dashboard/ShowItem.tsx";
import EditItem from "./pages/Dashboard/EditItem.tsx";
import Auth from "./pages/Auth/Auth.tsx";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <Auth />,
    children: [
      {
        path: "",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
    ],
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
    children: [
      {
        path: "",
        element: <ListItems />,
        loader: async () => {
          const response = await axios.get(
            "https://dashboard-i552.onrender.com/api/items",
            {
              headers: {
                Accept: "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
              },
            }
          );
          if (response.data) {
            return response.data;
          } else {
            throw new Error("Items not found");
          }
        },
      },
      {
        path: "add",
        element: <AddItem />,
      },
      {
        path: "show/:id",
        element: <ShowItem />,
      },
      {
        path: "edit/:id",
        element: <EditItem />,
      },
    ],
  },
]);
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={routes} />
  </StrictMode>
);
