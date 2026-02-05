import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import Layout from "./Layout";
import Home from "./Pages/Home";
import NotFound from "./Pages/NotFound";
import Blog from "./Pages/Blog";
import BlogDetails from "./Pages/BlogDetails";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/home", element: <Navigate to={"/"} /> },
      { path: "", element: <Home /> },
      {
        path: "/blog", children: [
          { index: true, element: <Blog /> },
          { path: "blogDetails", element: <BlogDetails /> }
        ]
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function App() {
  return <>
    <RouterProvider router={router} />
  </>

}