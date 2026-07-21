import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function MainLayout() {
  return (
    <>
      <Navbar
        cartCount={0}
        wishlistCount={0}
      />

      <Outlet />

      <Footer />
    </>
  );
}

export default MainLayout;