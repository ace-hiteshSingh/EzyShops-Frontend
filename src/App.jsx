import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Wishlist from "./pages/Wishlist";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import AdminDashboard from "./pages/AdminDashboard";
import AdminProducts from "./pages/AdminProducts";
import AdminEditProduct from "./pages/AdminEditProduct";
import AdminOrders from "./pages/AdminOrders";
import AdminUsers from "./pages/AdminUsers";


function App() {
  return (
    <Routes>

      <Route element={<MainLayout />}>

        <Route
          path="/"
          element={<Home />}
        />

        <Route

path="/product/:id"

element={<ProductDetails />}

/>

<Route
  path="/cart"
  element={<Cart />}
/>

        <Route
          path="/wishlist"
          element={<Wishlist />}
        />

        <Route
          path="/orders"
          element={<Orders />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

      </Route>

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="*"
        element={<NotFound />}
      />

      <Route
  path="/admin"
  element={<AdminDashboard />}
/>

<Route
  path="/admin/products"
  element={<AdminProducts />}
/>

<Route
  path="/admin/products/edit/:id"
  element={<AdminEditProduct />}
/>

  <Route
  path="/admin/orders"
  element={<AdminOrders />}
/>

<Route
  path="/admin/users"
  element={<AdminUsers />}
/>

    </Routes>

  

    
  );
}

export default App;