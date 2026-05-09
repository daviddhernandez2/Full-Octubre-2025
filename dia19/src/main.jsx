import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import User from "./pages/User.jsx";
import Nav from "./ui/Nav.jsx";
import Post, { postLoader } from "./pages/Post.jsx";
import ErrorPage from "./pages/ErrorPage.jsx";



function RootLayout({ children }) {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif" }}>
      <Nav />
      <div>{children}</div>
    </div>
  );
}

// Pequeño wrapper para usar layout con RouterProvider (v7 recomienda definir element)
function withLayout(element) {
  return <RootLayout>{element}</RootLayout>;
}

const router = createBrowserRouter([
  {
    path: "/",
    element: withLayout(<Home />),
    errorElement: <ErrorPage />,
  },
  {
    path: "/about",
    element: withLayout(<About />),
    errorElement: <ErrorPage />,
  },
  {
    path: "/user/:id",
    element: withLayout(<User />),
    errorElement: <ErrorPage />,
  },
  {
    path: "/post/:id",
    element: withLayout(<Post />),
    loader: postLoader, // 👈 aquí integras el const postLoader
    errorElement: <ErrorPage />,
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
