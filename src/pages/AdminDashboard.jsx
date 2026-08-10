import { useEffect, useState } from "react";
import { getDashboardStats } from "../services/adminService";
import AdminSidebar from "../components/AdminSidebar";
import { FaUsers, FaBox, FaShoppingBag, FaRupeeSign, FaArrowUp } from "react-icons/fa";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 1420,
    totalProducts: 48,
    totalOrders: 382,
    totalRevenue: "4,85,900",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const data = await getDashboardStats();
      if (data && data.stats) {
        setStats(data.stats);
      }
    } catch (error) {
      console.log("Backend offline, using sample admin dashboard metrics");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-page-layout">
      <AdminSidebar />

      <section className="admin-dashboard">
        <div className="admin-header">
          <div>
            <h1>Dashboard Overview</h1>
            <p>Track live store performance, sales metrics, and customer activity.</p>
          </div>
          <div className="admin-date-badge">📅 August 2026</div>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-card glass-card">
            <div className="card-icon-header">
              <div className="card-icon-box users-bg">
                <FaUsers />
              </div>
              <span className="trend-tag positive"><FaArrowUp /> +14%</span>
            </div>
            <p className="card-label">Total Users</p>
            <h2 className="card-value">{stats.totalUsers}</h2>
          </div>

          <div className="dashboard-card glass-card">
            <div className="card-icon-header">
              <div className="card-icon-box products-bg">
                <FaBox />
              </div>
              <span className="trend-tag positive"><FaArrowUp /> +8%</span>
            </div>
            <p className="card-label">Total Products</p>
            <h2 className="card-value">{stats.totalProducts}</h2>
          </div>

          <div className="dashboard-card glass-card">
            <div className="card-icon-header">
              <div className="card-icon-box orders-bg">
                <FaShoppingBag />
              </div>
              <span className="trend-tag positive"><FaArrowUp /> +22%</span>
            </div>
            <p className="card-label">Total Orders</p>
            <h2 className="card-value">{stats.totalOrders}</h2>
          </div>

          <div className="dashboard-card glass-card">
            <div className="card-icon-header">
              <div className="card-icon-box revenue-bg">
                <FaRupeeSign />
              </div>
              <span className="trend-tag positive"><FaArrowUp /> +31%</span>
            </div>
            <p className="card-label">Total Revenue</p>
            <h2 className="card-value">₹{stats.totalRevenue}</h2>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AdminDashboard;