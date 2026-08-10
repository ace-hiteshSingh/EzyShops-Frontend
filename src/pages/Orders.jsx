import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getOrders } from "../services/orderService";
import { formatCurrency } from "../utils/formatCurrency";
import { FaBoxOpen, FaTruck, FaCheckCircle, FaClock, FaArrowRight } from "react-icons/fa";
import "./Orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const data = await getOrders();
      if (data && data.orders && data.orders.length > 0) {
        setOrders(data.orders);
      } else {
        setOrders([
          {
            id: 1042,
            createdAt: new Date().toISOString(),
            totalAmount: 169999,
            orderStatus: "PROCESSING",
            itemsCount: 1,
            paymentMethod: "Online UPI"
          },
          {
            id: 1029,
            createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
            totalAmount: 29999,
            orderStatus: "DELIVERED",
            itemsCount: 2,
            paymentMethod: "Cash On Delivery"
          }
        ]);
      }
    } catch (error) {
      console.log("Backend offline, using sample order history");
      setOrders([
        {
          id: 1042,
          createdAt: new Date().toISOString(),
          totalAmount: 169999,
          orderStatus: "PROCESSING",
          itemsCount: 1,
          paymentMethod: "Online UPI"
        },
        {
          id: 1029,
          createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
          totalAmount: 29999,
          orderStatus: "DELIVERED",
          itemsCount: 2,
          paymentMethod: "Cash On Delivery"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: "100px 0", textAlign: "center" }}>
        <h2>Loading Orders...</h2>
      </div>
    );
  }

  return (
    <section className="orders-page container">
      <div className="orders-header">
        <h1>Order <span className="gradient-text">History</span></h1>
        <p>Track delivery status and view details of all your previous orders.</p>
      </div>

      {orders.length === 0 ? (
        <div className="empty-orders glass-card">
          <div className="empty-orders-icon">
            <FaBoxOpen />
          </div>
          <h2>No Orders Placed Yet</h2>
          <p>Explore our products and place your first order today!</p>
          <Link to="/products" className="primary-btn shop-btn">
            <span>Start Shopping</span>
            <FaArrowRight />
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card glass-card">
              <div className="order-col">
                <span className="order-label">Order Number</span>
                <h3>#EZY-{order.id}</h3>
              </div>

              <div className="order-col">
                <span className="order-label">Date Placed</span>
                <h3>{new Date(order.createdAt).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}</h3>
              </div>

              <div className="order-col">
                <span className="order-label">Total Amount</span>
                <h3>{formatCurrency(order.totalAmount)}</h3>
              </div>

              <div className="order-col">
                <span className="order-label">Status</span>
                <div className={`status-badge ${(order.orderStatus || "PROCESSING").toLowerCase()}`}>
                  {order.orderStatus === "DELIVERED" ? <FaCheckCircle /> : <FaClock />}
                  <span>{order.orderStatus || "PROCESSING"}</span>
                </div>
              </div>

              <div className="order-col action-col">
                <button className="secondary-btn view-btn">Track Order</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Orders;