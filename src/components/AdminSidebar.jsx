import { NavLink } from "react-router-dom";
import { FaChartPie, FaBox, FaClipboardList, FaUsers, FaStore, FaArrowLeft } from "react-icons/fa";
import "./AdminSidebar.css";

function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <div className="admin-logo">
        <FaStore className="admin-logo-icon" />
        <h2>Ezy<span>Admin</span></h2>
      </div>

      <nav className="admin-nav">
        <NavLink to="/admin" end className={({ isActive }) => isActive ? "active" : ""}>
          <FaChartPie /> Dashboard
        </NavLink>
        <NavLink to="/admin/products" className={({ isActive }) => isActive ? "active" : ""}>
          <FaBox /> Products
        </NavLink>
        <NavLink to="/admin/orders" className={({ isActive }) => isActive ? "active" : ""}>
          <FaClipboardList /> Orders
        </NavLink>
        <NavLink to="/admin/users" className={({ isActive }) => isActive ? "active" : ""}>
          <FaUsers /> Users
        </NavLink>
      </nav>

      <div className="admin-footer-link">
        <NavLink to="/">
          <FaArrowLeft /> Exit to Store
        </NavLink>
      </div>
    </aside>
  );
}

export default AdminSidebar;