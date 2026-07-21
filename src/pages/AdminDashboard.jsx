import { useEffect, useState } from "react";

import { getDashboardStats } from "../services/adminService";
import AdminSidebar from "../components/AdminSidebar";

import "./AdminDashboard.css";

function AdminDashboard() {

  const [stats, setStats] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    fetchStats();

  }, []);

  const fetchStats = async () => {

    try {

      const data = await getDashboardStats();

      setStats(data.stats);

    }

    catch (error) {

      console.error(error);

    }

    finally {

      setLoading(false);

    }

  };

  if (loading) {

    return <h2>Loading Dashboard...</h2>;

  }

 return (

  <div style={{ display: "flex" }}>

    <AdminSidebar />

    <section
      className="admin-dashboard"
      style={{ flex: 1 }}
    >

      <h1>EzyShops Admin Dashboard</h1>

      <div className="dashboard-grid">

        <div className="dashboard-card">

          <h2>👤 Users</h2>

          <h1>{stats.totalUsers}</h1>

        </div>

        <div className="dashboard-card">

          <h2>📦 Products</h2>

          <h1>{stats.totalProducts}</h1>

        </div>

        <div className="dashboard-card">

          <h2>📋 Orders</h2>

          <h1>{stats.totalOrders}</h1>

        </div>

        <div className="dashboard-card">

          <h2>💰 Revenue</h2>

          <h1>₹{stats.totalRevenue}</h1>

        </div>

      </div>

    </section>

  </div>

);

}

export default AdminDashboard;