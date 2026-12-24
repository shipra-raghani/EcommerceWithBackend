import { createBrowserRouter, RouterProvider } from "react-router-dom";
import First from "./components/First";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddProduct from "./pages/admin/AddProduct";
import "./App.css";
import Contact from "./pages/Contact";
import { AuthProvider } from "./contexts/AuthProvider";
import { CartProvider } from "./contexts/CartProvider";
import ProductDetails from "./pages/ProductDetails";
import CartDisplay from "./pages/CartDisplay.jsx";
import Profile from "./pages/Profile.jsx";
import AdminPanel from "./pages/admin/AdminPanel.jsx";
import Categories from "./pages/admin/Categories.jsx";
import Coupans from "./pages/admin/Coupans.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <AuthProvider>
        <CartProvider>
          <First />
        </CartProvider>
      </AuthProvider>
    ),
    children: [
      {
        index: true,
        element: <Products />,
      },
      {
        path: "/about",
        element: <Home />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/home",
        element: <Products />,
      },
      {
        path: "/product/add",
        element: <AddProduct />,
      },
      {
        path: "/product/:id",
        element: <ProductDetails />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/cart",
        element: <CartDisplay />,
      },
      {
        path: "/profile",
        element: <Profile />,
      },
      {
        path: "/adminPanel",
        element: <AdminPanel />,
        children: [
          {
            path: "categories",
            element: <Categories />,
          },
          {
            path: "coupans",
            element: <Coupans />,
          },
          {
            path: "products/add",
            element: <AddProduct />,
          },
        ],
      },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
