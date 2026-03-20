import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./MyOrders.css";

const STATUS_COLORS = {
  Pending:            { bg: "#fff3cd", color: "#856404" },
  Confirmed:          { bg: "#cce5ff", color: "#004085" },
  Packed:             { bg: "#d4edff", color: "#0c5460" },
  Shipped:            { bg: "#d1ecf1", color: "#0c5460" },
  "Out for Delivery": { bg: "#d4edda", color: "#155724" },
  Delivered:          { bg: "#c3e6cb", color: "#155724" },
  Cancelled:          { bg: "#f8d7da", color: "#721c24" },
};

const STEPS = ["Pending", "Confirmed", "Packed", "Shipped", "Out for Delivery", "Delivered"];

function MyOrders() {
  const { user, logout, API } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    if (!user) { navigate("/login"); return; }
    fetchOrders();
  }, [user]);

  const fetchOrders = async () => {
    try {
      // Fetch all orders and filter by customer email (guest-friendly)
      const res = await axios.get(`${API}/api/orders`);
      const myOrders = res.data.filter(
        o => o.customer?.email === user.email
      );
      setOrders(myOrders);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleLogout = () => { logout(); navigate("/"); };

  const getStepIndex = (status) => STEPS.indexOf(status);

  return (
    <>
      <Navbar />

      <div className="mo-wrapper">
        {/* PROFILE BAR */}
        <div className="mo-profile-bar">
          <div className="mo-profile-info">
            <div className="mo-avatar">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="mo-name">{user?.name}</div>
              <div className="mo-email">{user?.email}</div>
            </div>
          </div>
          <div className="mo-profile-actions">
            <button className="mo-products-btn" onClick={() => navigate("/products")}>
              Browse Products
            </button>
            <button className="mo-logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>

        <h2 className="mo-title">My Orders</h2>

        {loading ? (
          <div className="mo-loading">
            <div className="mo-spinner" />
            <p>Loading your orders...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="mo-empty">
            <span>📦</span>
            <h3>No orders yet</h3>
            <p>Your placed orders will appear here</p>
            <button onClick={() => navigate("/products")}>
              Shop Now →
            </button>
          </div>
        ) : (
          <div className="mo-list">
            {orders.map(order => (
              <div key={order._id} className="mo-card">

                {/* HEADER */}
                <div
                  className="mo-card-header"
                  onClick={() => setExpanded(expanded === order._id ? null : order._id)}
                >
                  <div className="mo-card-left">
                    <div className="mo-order-id">
                      #{order._id.slice(-8).toUpperCase()}
                    </div>
                    <div className="mo-order-date">
                      {new Date(order.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric", month: "short", year: "numeric"
                      })}
                    </div>
                    <div className="mo-item-count">
                      {order.products?.length} item{order.products?.length > 1 ? "s" : ""}
                    </div>
                  </div>

                  <div className="mo-card-right">
                    <div className="mo-amount">
                      ₹{Number(order.totalAmount || 0).toLocaleString("en-IN")}
                    </div>
                    <span
                      className="mo-badge"
                      style={STATUS_COLORS[order.orderStatus] || STATUS_COLORS.Pending}
                    >
                      {order.orderStatus}
                    </span>
                    <span className="mo-chevron">
                      {expanded === order._id ? "▲" : "▼"}
                    </span>
                  </div>
                </div>

                {/* EXPANDED */}
                {expanded === order._id && (
                  <div className="mo-card-body">

                    {/* PROGRESS TRACKER */}
                    {order.orderStatus !== "Cancelled" && (
                      <div className="mo-tracker">
                        {STEPS.map((step, i) => {
                          const currentIdx = getStepIndex(order.orderStatus);
                          const done = i <= currentIdx;
                          const active = i === currentIdx;
                          return (
                            <div key={step} className={`mo-step ${done ? "done" : ""} ${active ? "active" : ""}`}>
                              <div className="mo-step-dot">
                                {done ? "✓" : i + 1}
                              </div>
                              <div className="mo-step-label">{step}</div>
                              {i < STEPS.length - 1 && (
                                <div className={`mo-step-line ${done && i < currentIdx ? "done" : ""}`} />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* ITEMS */}
                    <div className="mo-items">
                      {order.products?.map((item, i) => (
                        <div key={i} className="mo-item">
                          <div className="mo-item-info">
                            <span className="mo-item-name">{item.name}</span>
                            <span className="mo-item-qty">Qty: {item.quantity}</span>
                          </div>
                          <span className="mo-item-price">
                            ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* TOTALS */}
                    <div className="mo-totals">
                      <div className="mo-total-row">
                        <span>Subtotal</span>
                        <span>₹{Number(order.subtotal || 0).toLocaleString("en-IN")}</span>
                      </div>
                      <div className="mo-total-row">
                        <span>GST (18%)</span>
                        <span>₹{Number(order.gst || 0).toLocaleString("en-IN")}</span>
                      </div>
                      <div className="mo-total-row">
                        <span>Shipping</span>
                        <span>₹{Number(order.shipping || 0).toLocaleString("en-IN")}</span>
                      </div>
                      <div className="mo-total-row grand">
                        <span>Total</span>
                        <span>₹{Number(order.totalAmount || 0).toLocaleString("en-IN")}</span>
                      </div>
                    </div>

                    {/* DELIVERY ADDRESS */}
                    <div className="mo-address">
                      <span className="mo-address-label">📍 Delivery Address</span>
                      <span>{order.customer?.address}, {order.customer?.pincode}</span>
                    </div>

                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}

export default MyOrders;