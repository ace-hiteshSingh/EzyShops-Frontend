import { NavLink } from "react-router-dom";

import "./AdminSidebar.css";

function AdminSidebar() {

  return (

    <aside className="admin-sidebar">

      <h2>EzyShops</h2>

      <NavLink to="/admin">📊 Dashboard</NavLink>

      <NavLink to="/admin/products">📦 Products</NavLink>

      <NavLink to="/admin/orders">📋 Orders</NavLink>

      <NavLink to="/admin/users">👥 Users</NavLink>

    </aside>

  );

}

export default AdminSidebar;